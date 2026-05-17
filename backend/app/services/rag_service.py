"""RAG service layer wrapping RAGAnything instance."""

import asyncio
import logging
import os
import sys
from pathlib import Path
from typing import Any

from app.core.config import settings
from app.models.schemas import GraphResponse, GraphNode, GraphEdge

logger = logging.getLogger(__name__)

# Set OpenAI env vars for lightrag before any imports
os.environ["OPENAI_API_KEY"] = settings.llm_api_key
if settings.llm_base_url:
    os.environ["OPENAI_API_BASE"] = settings.llm_base_url


class RAGService:
    """Manages RAGAnything instance lifecycle and operations."""

    def __init__(self):
        self._rag = None
        self._initialized = False
        self._lock = asyncio.Lock()

    def is_initialized(self) -> bool:
        return self._initialized

    async def initialize(self) -> dict[str, Any]:
        """Initialize RAGAnything instance with current configuration."""
        async with self._lock:
            if self._initialized:
                return {"success": True, "message": "Already initialized"}

            try:
                project_root = str(Path(__file__).parent.parent.parent.parent)
                if project_root not in sys.path:
                    sys.path.insert(0, project_root)

                from raganything import RAGAnything, RAGAnythingConfig
                from lightrag.llm.openai import openai_complete_if_cache, openai_embed
                from lightrag.utils import EmbeddingFunc

                config = RAGAnythingConfig(
                    working_dir=settings.rag_storage_dir,
                    parser="docling",
                    parse_method="auto",
                    enable_image_processing=True,
                    enable_table_processing=True,
                    enable_equation_processing=True,
                )

                # LLM function - uses env OPENAI_API_KEY/OPENAI_API_BASE
                async def llm_model_func(prompt, system_prompt=None, history_messages=[], **kwargs):
                    return await openai_complete_if_cache(
                        settings.llm_model,
                        prompt,
                        system_prompt=system_prompt,
                        history_messages=history_messages,
                        **kwargs,
                    )

                # Vision model function
                async def vision_model_func(
                    prompt, system_prompt=None, history_messages=[],
                    image_data=None, messages=None, **kwargs,
                ):
                    if messages:
                        return await openai_complete_if_cache(
                            settings.vision_model, "",
                            messages=messages,
                            **kwargs,
                        )
                    elif image_data:
                        return await openai_complete_if_cache(
                            settings.vision_model, "",
                            messages=[
                                {"role": "system", "content": system_prompt} if system_prompt else None,
                                {
                                    "role": "user",
                                    "content": [
                                        {"type": "text", "text": prompt},
                                        {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{image_data}"}},
                                    ],
                                },
                            ],
                            **kwargs,
                        )
                    else:
                        return await llm_model_func(prompt, system_prompt, history_messages, **kwargs)

                # Embedding function - uses env OPENAI_API_KEY/OPENAI_API_BASE
                embedding_func = EmbeddingFunc(
                    embedding_dim=settings.embedding_dim,
                    max_token_size=8192,
                    func=openai_embed,
                )

                self._rag = RAGAnything(
                    config=config,
                    llm_model_func=llm_model_func,
                    vision_model_func=vision_model_func,
                    embedding_func=embedding_func,
                )

                self._initialized = True
                logger.info("RAGAnything initialized successfully")
                return {"success": True, "message": "RAG initialized"}

            except Exception as e:
                logger.error(f"Failed to initialize RAGAnything: {e}")
                return {"success": False, "error": str(e)}

    async def ensure_initialized(self) -> dict[str, Any]:
        if not self._initialized:
            return await self.initialize()
        return {"success": True}

    async def process_document(self, file_path: str, output_dir: str = None) -> dict[str, Any]:
        """Process a document through the RAG pipeline."""
        result = await self.ensure_initialized()
        if not result.get("success"):
            return result

        try:
            file_path_obj = Path(file_path)
            text_extensions = {'.txt', '.md', '.markdown'}
            ext = file_path_obj.suffix.lower()

            if ext in text_extensions:
                logger.info(f"Using direct text insertion for {file_path}")
                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()

                await self._rag.insert_content_list(
                    content_list=[{"type": "text", "text": content, "page_idx": 0}],
                    file_path=file_path,
                )
                logger.info(f"Text insertion complete for {file_path}")
                return {"success": True, "file_path": file_path}

            logger.info(f"Using full document processing for {file_path}")
            await self._rag.process_document_complete(
                file_path=file_path,
                output_dir=output_dir or settings.rag_storage_dir,
                parse_method="auto",
            )
            return {"success": True, "file_path": file_path}
        except Exception as e:
            logger.error(f"Document processing failed: {e}")
            return {"success": False, "error": str(e)}

    async def query(self, query: str, mode: str = "mix", system_prompt: str = None) -> str:
        result = await self.ensure_initialized()
        if not result.get("success"):
            raise RuntimeError(f"RAG not initialized: {result.get('error')}")
        return await self._rag.aquery(query, mode=mode, system_prompt=system_prompt)

    async def query_multimodal(
        self, query: str, multimodal_content: list[dict], mode: str = "mix"
    ) -> str:
        result = await self.ensure_initialized()
        if not result.get("success"):
            raise RuntimeError(f"RAG not initialized: {result.get('error')}")
        return await self._rag.aquery_with_multimodal(
            query, multimodal_content=multimodal_content, mode=mode
        )

    async def get_graph(self, limit: int = 100) -> GraphResponse:
        result = await self.ensure_initialized()
        if not result.get("success"):
            return GraphResponse(nodes=[], edges=[])

        try:
            lightrag = self._rag.lightrag
            if not lightrag or not hasattr(lightrag, "chunk_entity_relation_graph"):
                return GraphResponse(nodes=[], edges=[])

            graph_storage = lightrag.chunk_entity_relation_graph
            if not graph_storage:
                return GraphResponse(nodes=[], edges=[])

            nodes = []
            edges = []

            if hasattr(graph_storage, "graph"):
                nx_graph = graph_storage.graph
            elif hasattr(graph_storage, "_graph"):
                nx_graph = graph_storage._graph
            else:
                return GraphResponse(nodes=[], edges=[])

            node_count = 0
            for node_id, node_data in nx_graph.nodes(data=True):
                if node_count >= limit:
                    break
                nodes.append(
                    GraphNode(
                        id=str(node_id),
                        label=str(node_data.get("label", node_id)),
                        type=str(node_data.get("type", "entity")),
                        properties={k: str(v) for k, v in node_data.items() if k not in ("label", "type")},
                    )
                )
                node_count += 1

            node_ids = {n.id for n in nodes}
            for source, target, edge_data in nx_graph.edges(data=True):
                if source in node_ids and target in node_ids:
                    edges.append(
                        GraphEdge(
                            source=str(source),
                            target=str(target),
                            label=str(edge_data.get("label", "")),
                            weight=float(edge_data.get("weight", 1.0)),
                        )
                    )

            return GraphResponse(nodes=nodes, edges=edges)

        except Exception as e:
            logger.error(f"Failed to get graph data: {e}")
            return GraphResponse(nodes=[], edges=[])


# Singleton instance
rag_service = RAGService()
