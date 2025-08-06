from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api.v1.api import api_router as api_router_v1

app = FastAPI(title="ClarityHealth AI API", version="1.0")

origins = [
    "http://localhost:5173",  # The origin for our React frontend
    "http://127.0.0.1:5173",
]

# Add the CORS middleware to the application
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,  # Allows cookies to be included in requests
    allow_methods=["*"],  # Allows all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],  # Allows all headers
)

app.include_router(api_router_v1, prefix="/api/v1")


@app.get("/")
def read_root():
    return {"message": "Welcome to the ClarityHealth AI API"}
