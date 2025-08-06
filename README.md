# ClarityHealth AI 🩺

An intelligent document analysis platform that leverages AI to extract insights from medical documents and provide instant, accurate answers through natural language queries.

## Features

- **Lightning-Fast AI Responses** - Powered by Groq's optimized inference for sub-second response times
- **Smart Document Processing** - Upload PDF documents and get instant AI-powered analysis
- **Natural Language Q&A** - Ask questions in plain English and get precise, well-formatted answers
- **Real-time Streaming** - Watch answers appear in real-time with smooth streaming responses
- **Modern UI** - Clean, responsive interface built with React and Tailwind CSS
- **Secure & Private** - Documents are processed locally with vector embeddings

## Tech Stack

### Backend

- **FastAPI** - High-performance Python web framework
- **LangChain** - AI framework for document processing and RAG pipeline
- **Groq** - Ultra-fast LLM inference platform
- **ChromaDB** - Vector database for document embeddings
- **HuggingFace** - Sentence transformers for embeddings
- **PyPDF** - PDF document processing

### Frontend

- **React 19** - Modern UI framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Vite** - Fast development and build tool
- **Lucide React** - Beautiful icons

## Usage

1. **Upload a Document** - Upload a PDF file (max 10MB) through the web interface
2. **Wait for Processing** - The AI will automatically extract and embed the content
3. **Ask Questions** - Use natural language to query your document
4. **Get Instant Answers** - Receive formatted, contextual responses in real-time

### Example Questions

- "What are the main findings and conclusions?"
- "Provide a detailed summary of key recommendations"
- "List all medications, dosages, and contraindications"
- "Explain the methodology used in this research"

## Project Structure

```
clarityhealth-ai/
├── backend/
│   ├── app/
│   │   ├── api/v1/           # API routes
│   │   ├── core/             # Core business logic
│   │   └── main.py           # FastAPI app entry point
│   ├── pyproject.toml        # Python dependencies
│   └── chroma_db/            # Vector database storage
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── lib/              # Utility functions
│   │   └── main.tsx          # React app entry point
│   ├── package.json          # Node.js dependencies
│   └── vite.config.ts        # Vite configuration
└── README.md
```

## API Endpoints

- `POST /api/v1/documents/upload` - Upload and process PDF documents
- `POST /api/v1/documents/chat` - Query documents with streaming responses
- `GET /` - Health check endpoint
- `GET /docs` - Interactive API documentation

## Key Features Explained

### RAG Pipeline

The application uses Retrieval-Augmented Generation (RAG) to:

1. Split documents into meaningful chunks
2. Generate vector embeddings using HuggingFace models
3. Store embeddings in ChromaDB for fast retrieval
4. Retrieve relevant context for user queries
5. Generate responses using Groq's LLM with retrieved context

### Streaming Responses

Real-time response streaming provides immediate feedback:

- Responses appear word-by-word as they're generated
- Server-Sent Events (SSE) for efficient streaming
- Smooth user experience with visual loading indicators
