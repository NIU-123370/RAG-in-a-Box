"""Pydantic models for API request/response schemas."""

from datetime import datetime
from enum import Enum
from typing import Any

from pydantic import BaseModel, Field


class DocumentStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


class DocumentUploadResponse(BaseModel):
    file_id: str
    filename: str
    file_path: str
    status: DocumentStatus = DocumentStatus.PENDING


class DocumentStatusResponse(BaseModel):
    file_id: str
    filename: str
    status: DocumentStatus
    created_at: datetime
    error: str | None = None


class DocumentListItem(BaseModel):
    file_id: str
    filename: str
    status: DocumentStatus
    created_at: datetime


class DocumentListResponse(BaseModel):
    documents: list[DocumentListItem]
    total: int


class QueryRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=10000)
    mode: str = Field(default="mix", pattern="^(local|global|hybrid|naive|mix|bypass)$")
    system_prompt: str | None = None


class QueryResponse(BaseModel):
    answer: str
    mode: str
    query: str


class MultimodalContentItem(BaseModel):
    type: str = Field(..., pattern="^(image|table|equation)$")
    img_path: str | None = None
    table_data: str | None = None
    table_caption: str | None = None
    latex: str | None = None
    equation_caption: str | None = None


class MultimodalQueryRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=10000)
    multimodal_content: list[MultimodalContentItem] = Field(..., min_length=1)
    mode: str = Field(default="mix", pattern="^(local|global|hybrid|naive|mix|bypass)$")


class MultimodalQueryResponse(BaseModel):
    answer: str
    mode: str
    query: str
    multimodal_count: int


class GraphNode(BaseModel):
    id: str
    label: str
    type: str = "entity"
    properties: dict[str, Any] = {}


class GraphEdge(BaseModel):
    source: str
    target: str
    label: str = ""
    weight: float = 1.0


class GraphResponse(BaseModel):
    nodes: list[GraphNode]
    edges: list[GraphEdge]


class ErrorResponse(BaseModel):
    error: str
    detail: str | None = None


class ProgressMessage(BaseModel):
    type: str = Field(..., pattern="^(progress|completed|error)$")
    percentage: float = 0.0
    current_step: str = ""
    error: str | None = None
