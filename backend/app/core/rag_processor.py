# backend/app/core/rag_processor.py

import tempfile
import os
from dotenv import load_dotenv
from fastapi import UploadFile
from pydantic import BaseModel

# LangChain specific imports
from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.chains import RetrievalQA
from langchain_groq import ChatGroq

# Updated imports to address deprecation warnings
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_huggingface import HuggingFaceEndpoint
from langchain_chroma import Chroma


# This should be one of the first things that runs when the module is imported
load_dotenv()

# Define a persistent directory for ChromaDB
CHROMA_DB_PATH = "./chroma_db"


# Pydantic model for the chat query request body
class ChatQuery(BaseModel):
    query: str


def get_vector_store():
    """Initializes and returns the vector store."""
    embedding_function = HuggingFaceEmbeddings(
        model_name="all-MiniLM-L6-v2", model_kwargs={"device": "cpu"}
    )
    return Chroma(
        persist_directory=CHROMA_DB_PATH, embedding_function=embedding_function
    )


def process_document(file: UploadFile):
    """The main ingestion pipeline function."""
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp_file:
            tmp_file.write(file.file.read())
            tmp_file_path = tmp_file.name

        loader = PyPDFLoader(tmp_file_path)
        documents = loader.load()

        if not documents:
            print(
                "Warning: PyPDFLoader returned no documents. The PDF might be empty or unreadable."
            )
            return {"status": "error", "message": "Could not extract text from PDF."}

        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000, chunk_overlap=100
        )
        chunks = text_splitter.split_documents(documents)

        if not chunks:
            print(
                "Warning: Text splitter returned no chunks. The document might have very little text."
            )
            return {"status": "error", "message": "No text chunks to process."}

        vector_store = get_vector_store()
        vector_store.add_documents(chunks)

        # .persist() is no longer needed with modern Chroma; it persists automatically.
        # We can remove the line `vector_store.persist()`

        print(
            f"Successfully processed and embedded {len(chunks)} chunks from {file.filename}."
        )
        return {"status": "success", "message": f"Processed {len(chunks)} chunks."}

    except Exception as e:
        print(f"An error occurred during document processing: {e}")
        return {"status": "error", "message": str(e)}
    finally:
        if "tmp_file_path" in locals() and os.path.exists(tmp_file_path):
            os.remove(tmp_file_path)


def get_qa_chain():
    """Initializes and returns a RetrievalQA chain, now using Groq."""
    vector_store = get_vector_store()

    # Initialize the Groq Chat model.
    # The library will automatically find the GROQ_API_KEY
    llm = ChatGroq(
        model_name="llama3-8b-8192",
        temperature=0,  # We want factual, deterministic answers
    )

    retriever = vector_store.as_retriever(search_kwargs={"k": 3})

    # The rest of the chain construction is identical.
    qa_chain = RetrievalQA.from_chain_type(
        llm=llm, chain_type="stuff", retriever=retriever, return_source_documents=True
    )
    return qa_chain


async def get_chat_response(query: str):
    """Handles a chat query by retrieving context and generating a response."""
    qa_chain = get_qa_chain()

    try:
        # Use ainvoke instead of astream for Groq compatibility
        result = await qa_chain.ainvoke({"query": query})

        # Extract the result text
        response_text = result.get("result", "")

        # Stream the response in chunks with proper SSE formatting
        words = response_text.split()
        current_chunk = ""

        for i, word in enumerate(words):
            current_chunk += word + " "

            # Send chunks of approximately 5-10 words for smooth streaming
            if (i + 1) % 8 == 0 or i == len(words) - 1:
                # Format as Server-Sent Events
                yield f"data: {current_chunk}\n\n"
                current_chunk = ""

        # Send completion signal
        yield "data: [DONE]\n\n"

    except Exception as e:
        print(f"Error in get_chat_response: {e}")
        # Send error in SSE format
        yield f"data: Sorry, I encountered an error while processing your question. Please try again.\n\n"
        yield "data: [DONE]\n\n"
