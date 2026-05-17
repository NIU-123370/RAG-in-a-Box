"""Document management API endpoints."""

import asyncio
import hashlib
import logging
from datetime import datetime
from pathlib import Path

from fastapi import APIRouter, HTTPException, UploadFile, File, WebSocket, WebSocketDisconnect

from app.core.config import settings
from app.models.schemas import (
    DocumentUploadResponse,
    DocumentStatusResponse,
    DocumentListResponse,
    DocumentListItem,
    DocumentStatus,
    ProgressMessage,
)
from app.services.rag_service import rag_service

logger = logging.getLogger(__name__)

router = APIRouter()

# In-memory document store
_documents: dict[str, dict] = {}

# WebSocket connections for progress tracking
_progress_connections: dict[str, list[WebSocket]] = {}


def _generate_file_id(filename: str, content: bytes) -> str:
    """Generate a unique file ID based on filename and content hash."""
    content_hash = hashlib.md5(content).hexdigest()[:8]
    name_part = Path(filename).stem[:20]
    return f"{name_part}_{content_hash}"


async def _broadcast_progress(file_id: str, message: ProgressMessage):
    """Broadcast progress to all connected WebSocket clients."""
    if file_id in _progress_connections:
        dead_connections = []
        for ws in _progress_connections[file_id]:
            try:
                await ws.send_json(message.model_dump())
            except Exception:
                dead_connections.append(ws)
        for ws in dead_connections:
            _progress_connections[file_id].remove(ws)


async def _process_document_background(file_id: str, file_path: str):
    """Background task for document processing."""
    doc = _documents.get(file_id)
    if not doc:
        return

    try:
        doc["status"] = DocumentStatus.PROCESSING
        await _broadcast_progress(file_id, ProgressMessage(
            type="progress", percentage=10, current_step="Starting document processing..."
        ))

        # Process via RAG service
        result = await rag_service.process_document(file_path)

        if result.get("success"):
            doc["status"] = DocumentStatus.COMPLETED
            await _broadcast_progress(file_id, ProgressMessage(
                type="completed", percentage=100, current_step="Processing complete"
            ))
        else:
            doc["status"] = DocumentStatus.FAILED
            doc["error"] = result.get("error", "Unknown error")
            await _broadcast_progress(file_id, ProgressMessage(
                type="error", error=doc["error"]
            ))

    except Exception as e:
        logger.error(f"Document processing failed: {e}")
        doc["status"] = DocumentStatus.FAILED
        doc["error"] = str(e)
        await _broadcast_progress(file_id, ProgressMessage(
            type="error", error=str(e)
        ))


@router.post("/upload", response_model=DocumentUploadResponse)
async def upload_document(file: UploadFile = File(...)):
    """Upload a document for processing."""
    ext = Path(file.filename).suffix.lower()
    if ext not in settings.allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail=f"File type '{ext}' not supported. Allowed: {settings.allowed_extensions}",
        )

    content = await file.read()
    if len(content) > settings.max_upload_size:
        raise HTTPException(
            status_code=413,
            detail=f"File too large. Max size: {settings.max_upload_size // (1024*1024)}MB",
        )

    file_id = _generate_file_id(file.filename, content)
    upload_dir = Path(settings.upload_dir)
    upload_dir.mkdir(parents=True, exist_ok=True)
    file_path = upload_dir / f"{file_id}{ext}"

    with open(file_path, "wb") as f:
        f.write(content)

    _documents[file_id] = {
        "file_id": file_id,
        "filename": file.filename,
        "file_path": str(file_path),
        "status": DocumentStatus.PENDING,
        "created_at": datetime.now(),
        "error": None,
    }

    return DocumentUploadResponse(
        file_id=file_id,
        filename=file.filename,
        file_path=str(file_path),
        status=DocumentStatus.PENDING,
    )


@router.get("/{file_id}/status", response_model=DocumentStatusResponse)
async def get_document_status(file_id: str):
    """Get document processing status."""
    if file_id not in _documents:
        raise HTTPException(status_code=404, detail="Document not found")

    doc = _documents[file_id]
    return DocumentStatusResponse(
        file_id=doc["file_id"],
        filename=doc["filename"],
        status=doc["status"],
        created_at=doc["created_at"],
        error=doc.get("error"),
    )


@router.post("/{file_id}/process")
async def process_document(file_id: str):
    """Trigger document processing."""
    if file_id not in _documents:
        raise HTTPException(status_code=404, detail="Document not found")

    doc = _documents[file_id]
    if doc["status"] == DocumentStatus.PROCESSING:
        raise HTTPException(status_code=409, detail="Document is already being processed")

    # Start background processing
    asyncio.create_task(_process_document_background(file_id, doc["file_path"]))

    return {"message": "Processing started", "file_id": file_id}


@router.get("", response_model=DocumentListResponse)
async def list_documents(status: str | None = None):
    """List all documents with optional status filter."""
    docs = list(_documents.values())

    if status:
        docs = [d for d in docs if d["status"] == status]

    docs.sort(key=lambda x: x["created_at"], reverse=True)

    return DocumentListResponse(
        documents=[
            DocumentListItem(
                file_id=d["file_id"],
                filename=d["filename"],
                status=d["status"],
                created_at=d["created_at"],
            )
            for d in docs
        ],
        total=len(docs),
    )


@router.delete("/{file_id}")
async def delete_document(file_id: str):
    """Delete a document and its processing results."""
    if file_id not in _documents:
        raise HTTPException(status_code=404, detail="Document not found")

    doc = _documents.pop(file_id)

    file_path = Path(doc["file_path"])
    if file_path.exists():
        file_path.unlink()

    return {"message": "Document deleted", "file_id": file_id}


@router.websocket("/ws/progress/{file_id}")
async def websocket_progress(websocket: WebSocket, file_id: str):
    """WebSocket endpoint for real-time processing progress."""
    await websocket.accept()

    if file_id not in _progress_connections:
        _progress_connections[file_id] = []
    _progress_connections[file_id].append(websocket)

    try:
        # Send current status immediately
        if file_id in _documents:
            doc = _documents[file_id]
            await websocket.send_json(
                ProgressMessage(
                    type="progress",
                    percentage=100 if doc["status"] == DocumentStatus.COMPLETED else 0,
                    current_step=doc["status"].value,
                ).model_dump()
            )

        # Keep connection alive
        while True:
            data = await websocket.receive_text()
            # Client can send pings
            if data == "ping":
                await websocket.send_text("pong")

    except WebSocketDisconnect:
        pass
    finally:
        if file_id in _progress_connections:
            _progress_connections[file_id] = [
                ws for ws in _progress_connections[file_id] if ws != websocket
            ]
