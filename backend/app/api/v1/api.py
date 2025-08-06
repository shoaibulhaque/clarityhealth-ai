from fastapi import APIRouter
from .endpoints import documents

# This is the main router for the v1 API.
# It includes the routers from all the endpoint files.
api_router = APIRouter()
api_router.include_router(documents.router, prefix="/documents", tags=["documents"])
