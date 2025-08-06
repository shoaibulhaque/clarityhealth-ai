from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import StreamingResponse

# Processor
from app.core.rag_processor import process_document, get_chat_response, ChatQuery

# APIRouter creates path operations for different modules
router = APIRouter()


@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    """
    Receives a PDF file, validates it, and prepares for processing.
    For now, it just returns the file's details.
    """

    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=400, detail="Invalid file type. Only PDFs are allowed."
        )

    result = process_document(file)

    return {
        "filename": file.filename,
        "content_type": file.content_type,
        "message": "File processed and embedded successfully",
        "details": result["message"],
    }


@router.post("/chat")
async def chat_with_document(query: ChatQuery):
    """
    Receives a user's query and streams back the LLM's response.
    """
    try:
        # Use the generator function to get a streaming response
        return StreamingResponse(
            get_chat_response(query.query), media_type="text/event-stream"
        )
    except Exception as e:
        print(f"Error in chat endpoint: {e}")
        raise HTTPException(status_code=500, detail=str(e))
