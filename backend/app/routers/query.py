"""Query API endpoints."""

from fastapi import APIRouter, HTTPException

from app.models.schemas import (
    QueryRequest,
    QueryResponse,
    MultimodalQueryRequest,
    MultimodalQueryResponse,
    ErrorResponse,
)
from app.services.rag_service import rag_service

router = APIRouter()


@router.post("", response_model=QueryResponse)
async def text_query(request: QueryRequest):
    """Execute a text query against the RAG system."""
    if not rag_service.is_initialized():
        raise HTTPException(
            status_code=400,
            detail="RAG system not initialized. Please process a document first.",
        )

    try:
        result = await rag_service.query(
            query=request.query,
            mode=request.mode,
            system_prompt=request.system_prompt,
        )
        return QueryResponse(answer=result, mode=request.mode, query=request.query)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/multimodal", response_model=MultimodalQueryResponse)
async def multimodal_query(request: MultimodalQueryRequest):
    """Execute a multimodal query with images, tables, or equations."""
    if not rag_service.is_initialized():
        raise HTTPException(
            status_code=400,
            detail="RAG system not initialized. Please process a document first.",
        )

    try:
        multimodal_content = [
            item.model_dump(exclude_none=True) for item in request.multimodal_content
        ]
        result = await rag_service.query_multimodal(
            query=request.query,
            multimodal_content=multimodal_content,
            mode=request.mode,
        )
        return MultimodalQueryResponse(
            answer=result,
            mode=request.mode,
            query=request.query,
            multimodal_count=len(request.multimodal_content),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
