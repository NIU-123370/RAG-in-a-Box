"""Knowledge graph API endpoints."""

from fastapi import APIRouter

from app.models.schemas import GraphResponse, GraphNode, GraphEdge
from app.services.rag_service import rag_service

router = APIRouter()


@router.get("", response_model=GraphResponse)
async def get_graph(limit: int = 100):
    """Get knowledge graph data for visualization."""
    if not rag_service.is_initialized():
        return GraphResponse(nodes=[], edges=[])

    try:
        graph_data = await rag_service.get_graph(limit=limit)
        return graph_data
    except Exception:
        return GraphResponse(nodes=[], edges=[])
