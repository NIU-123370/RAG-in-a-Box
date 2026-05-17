<div align="center">

<div style="margin: 20px 0;">
  <img src="./assets/logo.png" width="120" height="120" alt="RAG-in-a-Box Logo" style="border-radius: 20px; box-shadow: 0 8px 32px rgba(0, 217, 255, 0.3);">
</div>

# 🚀 RAG-in-a-Box: 一体化多模态RAG知识系统

<div align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Orbitron&size=24&duration=3000&pause=1000&color=00D9FF&center=true&vCenter=true&width=600&lines=RAG-in-a-Box;多模态文档处理+知识图谱+智能检索;Powered+by+LightRAG" alt="Typing Animation" />
</div>

<div align="center">
  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 15px; padding: 25px; text-align: center;">
    <p>
      <a href='https://github.com/HKUDS/RAG-Anything'><img src='https://img.shields.io/badge/🔥项目-主页-00d9ff?style=for-the-badge&logo=github&logoColor=white&labelColor=1a1a2e'></a>
      <a href='https://arxiv.org/abs/2510.12323'><img src='https://img.shields.io/badge/📄arXiv-2510.12323-ff6b6b?style=for-the-badge&logo=arxiv&logoColor=white&labelColor=1a1a2e'></a>
      <a href='https://github.com/HKUDS/LightRAG'><img src='https://img.shields.io/badge/⚡基于-LightRAG-4ecdc4?style=for-the-badge&logo=lightning&logoColor=white&labelColor=1a1a2e'></a>
    </p>
    <p>
      <img src="https://img.shields.io/badge/🐍Python-3.10+-4ecdc4?style=for-the-badge&logo=python&logoColor=white&labelColor=1a1a2e">
      <img src="https://img.shields.io/badge/⚛️React-18-61dafb?style=for-the-badge&logo=react&logoColor=white&labelColor=1a1a2e">
      <img src="https://img.shields.io/badge/⚡Vite-5-646cff?style=for-the-badge&logo=vite&logoColor=white&labelColor=1a1a2e">
    </p>
  </div>
</div>

</div>

<div align="center">
  <div style="width: 100%; height: 2px; margin: 20px 0; background: linear-gradient(90deg, transparent, #00d9ff, transparent);"></div>
</div>

---

## 🌟 系统概述

*下一代多模态智能*

<div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); border-radius: 15px; padding: 25px; margin: 20px 0; border: 2px solid #00d9ff; box-shadow: 0 0 30px rgba(0, 217, 255, 0.3);">

现代文档日益包含多样化的多模态内容——文本、图像、表格、公式、图表和多媒体——传统的文本RAG系统无法有效处理这些内容。**RAG-in-a-Box** 作为基于 [LightRAG](https://github.com/HKUDS/LightRAG) 构建的综合性**一体化多模态文档处理RAG系统**，解决了这一挑战。

作为统一解决方案，RAG-in-a-Box **消除了对多个专业工具的需求**。它在单一集成框架内提供**跨所有内容模态的无缝处理和查询**。与难以处理非文本元素的传统RAG方法不同，我们的一体化系统提供**全面的多模态检索能力**。

用户可以通过**一个统一界面**查询包含**交错文本**、**视觉图表**、**结构化表格**和**数学公式**的文档。这种整合方法使RAG-in-a-Box在学术研究、技术文档、财务报告和企业知识管理等领域尤为宝贵。

<img src="assets/rag_anything_framework.png" alt="RAG-in-a-Box 架构图" />

</div>

### 🎯 核心特性

<div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 15px; padding: 25px; margin: 20px 0;">

- **🔄 端到端多模态处理流水线** - 提供从文档解析到多模态查询响应的完整处理链路
- **📄 多格式文档支持** - 支持PDF、Office文档、图像等主流文档格式的统一处理
- **🧠 多模态内容分析引擎** - 针对图像、表格、公式和通用文本内容部署专门的处理器
- **🔗 基于知识图谱索引** - 实现自动化实体提取和关系构建，建立跨模态的语义连接网络
- **⚡ 灵活的处理架构** - 支持基于MinerU的智能解析模式和直接多模态内容插入模式
- **📋 直接内容列表插入** - 跳过文档解析，直接插入来自外部源的预解析内容列表
- **🎯 跨模态检索机制** - 实现跨文本和多模态内容的智能检索
- **🖥️ 可视化Web界面** - 提供React前端，支持文档上传、查询和知识图谱可视化


</div>

---

## 🏗️ 算法原理与架构

<div style="background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%); border-radius: 15px; padding: 25px; margin: 20px 0; border-left: 5px solid #00d9ff;">

### 核心算法

**RAG-in-a-Box** 采用灵活的分层架构设计，实现多阶段多模态处理流水线，将传统RAG系统扩展为支持异构内容类型的综合处理平台。

</div>

<div align="center">
  <div style="width: 100%; max-width: 600px; margin: 20px auto; padding: 20px; background: linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(0, 217, 255, 0.05) 100%); border-radius: 15px; border: 1px solid rgba(0, 217, 255, 0.2);">
    <div style="display: flex; justify-content: space-around; align-items: center; flex-wrap: wrap; gap: 20px;">
      <div style="text-align: center;">
        <div style="font-size: 24px; margin-bottom: 10px;">📄</div>
        <div style="font-size: 14px; color: #00d9ff;">文档解析</div>
      </div>
      <div style="font-size: 20px; color: #00d9ff;">→</div>
      <div style="text-align: center;">
        <div style="font-size: 24px; margin-bottom: 10px;">🧠</div>
        <div style="font-size: 14px; color: #00d9ff;">内容分析</div>
      </div>
      <div style="font-size: 20px; color: #00d9ff;">→</div>
      <div style="text-align: center;">
        <div style="font-size: 24px; margin-bottom: 10px;">🔍</div>
        <div style="font-size: 14px; color: #00d9ff;">知识图谱</div>
      </div>
      <div style="font-size: 20px; color: #00d9ff;">→</div>
      <div style="text-align: center;">
        <div style="font-size: 24px; margin-bottom: 10px;">🎯</div>
        <div style="font-size: 14px; color: #00d9ff;">智能检索</div>
      </div>
    </div>
  </div>
</div>

### 1. 文档解析阶段

<div style="background: linear-gradient(90deg, #1a1a2e 0%, #16213e 100%); border-radius: 10px; padding: 20px; margin: 15px 0; border-left: 4px solid #4ecdc4;">

该系统构建了高精度文档解析平台，通过结构化提取引擎实现多模态元素的完整识别与提取。系统采用自适应内容分解机制，智能分离文档中的文本、图像、表格、公式等异构内容，并保持其语义关联性。

**核心组件：**

- **⚙️ 结构化提取引擎**：集成 [MinerU](https://github.com/opendatalab/MinerU) 文档解析框架，实现精确的文档结构识别与内容提取
- **🧩 自适应内容分解机制**：自动识别并提取文档中的文本块、图像、表格、公式等异构元素
- **📁 多格式兼容处理**：支持PDF、Office文档系列、图像等主流格式的统一处理

</div>

### 2. 多模态内容理解与处理

<div style="background: linear-gradient(90deg, #16213e 0%, #0f3460 100%); border-radius: 10px; padding: 20px; margin: 15px 0; border-left: 4px solid #ff6b6b;">

该多模态内容处理系统通过自主分类路由机制实现异构内容的智能识别与优化分发。系统采用并发多流水线架构，确保文本和多模态内容的高效并行处理。

**核心组件：**

- **🎯 自主内容分类与路由**：自动识别、分类并将不同内容类型路由至优化的执行通道
- **⚡ 并发多流水线架构**：通过专用处理流水线实现文本和多模态内容的并发执行
- **🏗️ 文档层次结构提取**：在内容转换过程中提取并保持原始文档的层次结构

</div>

### 3. 多模态分析引擎

<div style="background: linear-gradient(90deg, #0f3460 0%, #1a1a2e 100%); border-radius: 10px; padding: 20px; margin: 15px 0; border-left: 4px solid #00d9ff;">

系统部署了面向异构数据模态的模态感知处理单元：

**专用分析器：**

- **🔍 视觉内容分析器**：集成视觉模型进行图像分析，生成上下文感知的描述性标题
- **📊 结构化数据解释器**：对表格和结构化数据格式进行系统性解释，识别数据趋势
- **📐 数学表达式解析器**：高精度解析复杂数学表达式，提供原生LaTeX格式支持
- **🔧 可扩展模态处理器**：为自定义和新兴内容类型提供可配置的处理框架

</div>

### 4. 多模态知识图谱索引

<div style="background: linear-gradient(90deg, #1a1a2e 0%, #16213e 100%); border-radius: 10px; padding: 20px; margin: 15px 0; border-left: 4px solid #4ecdc4;">

多模态知识图谱构建模块将文档内容转换为结构化语义表示。系统提取多模态实体，建立跨模态关系，并保持层次化组织结构。

**核心功能：**

- **🔍 多模态实体提取**：将重要的多模态元素转换为结构化知识图谱实体
- **🔗 跨模态关系映射**：在文本实体和多模态组件之间建立语义连接和依赖关系
- **🏗️ 层次结构保持**：通过"归属于"关系链维护原始文档组织结构
- **⚖️ 加权关系评分**：为关系类型分配定量相关性分数

</div>

### 5. 模态感知检索

<div style="background: linear-gradient(90deg, #16213e 0%, #0f3460 100%); border-radius: 10px; padding: 20px; margin: 15px 0; border-left: 4px solid #ff6b6b;">

混合检索系统结合向量相似性搜索与图遍历算法，实现全面的内容检索。

**检索机制：**

- **🔀 向量-图谱融合**：集成向量相似性搜索与图遍历算法，同时利用语义嵌入和结构关系
- **📊 模态感知排序**：实现基于内容类型相关性的自适应评分机制
- **🔗 关系一致性维护**：维护检索元素间的语义和结构关系

</div>

---

## 🖥️ 前端界面

本项目提供了完整的Web前端，包含以下四个核心页面：

### 1. 文档上传页面 (`/`)

<div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 10px; padding: 20px; margin: 15px 0; border-left: 4px solid #0891B2;">

- 支持**拖拽上传**或点击选择文件
- 实时显示上传和处理进度（WebSocket推送）
- 处理完成后可直接跳转到查询页面或文档库
- 支持的文件格式：PDF、DOC/DOCX、PPT/PPTX、XLS/XLSX、JPG/PNG/GIF/WebP、TXT/MD
- 最大文件大小：100MB

</div>

### 2. 文档库页面 (`/documents`)

<div style="background: linear-gradient(135deg, #16213e 0%, #0f3460 100%); border-radius: 10px; padding: 20px; margin: 15px 0; border-left: 4px solid #3B82F6;">

- 查看所有已上传的文档列表，显示文件图标和类型
- 按状态筛选：等待中(QUEUED)、处理中(PROCESSING)、已完成(READY)、失败(FAILED)
- 显示文档处理状态、上传时间和文件大小
- 支持删除不需要的文档

</div>

### 3. 智能查询页面 (`/query`)

<div style="background: linear-gradient(90deg, #0f3460 0%, #1a1a2e 100%); border-radius: 10px; padding: 20px; margin: 15px 0; border-left: 4px solid #10B981;">

- **五种查询模式**：
  - `LOCAL` - 本地上下文检索，适合具体细节查询
  - `GLOBAL` - 全局知识检索，适合宏观概览查询
  - `HYBRID` - 混合检索，结合本地和全局
  - `NAIVE` - 纯向量搜索
  - `MIX` - 综合所有模式，获取最全面结果
- 支持**多模态查询**：可附加表格数据或LaTeX数学公式
- 查询结果以Markdown格式渲染展示
- 保留最近10条查询历史记录

</div>

### 4. 知识图谱页面 (`/graph`)

<div style="background: linear-gradient(90deg, #1a1a2e 0%, #16213e 100%); border-radius: 10px; padding: 20px; margin: 15px 0; border-left: 4px solid #8B5CF6;">

- 使用Canvas力导向图可视化知识图谱
- 不同实体类型使用不同颜色标识
- 支持节点搜索和筛选
- 点击节点查看详细属性信息
- 可调节显示节点数量（默认100个）

</div>

---

## 🚀 快速开始

### 环境要求

- Python 3.10+
- Node.js 18+
- npm 或 yarn

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd RAG-in-a-Box
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env`，并填入你的API配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```bash
# 服务器配置
HOST=0.0.0.0
PORT=9621

# LLM 配置
LLM_BINDING=openai
LLM_MODEL=gpt-4o-mini
VISION_MODEL=gpt-4o
LLM_BINDING_HOST=https://api.openai.com/v1
LLM_BINDING_API_KEY=your-api-key-here

# Embedding 配置
EMBEDDING_BINDING=openai
EMBEDDING_MODEL=text-embedding-3-small
EMBEDDING_DIM=1536
EMBEDDING_BINDING_API_KEY=your-api-key-here
EMBEDDING_BINDING_HOST=https://api.openai.com/v1
```

### 3. 安装后端依赖

```bash
# 方式一：使用 pip
pip install -e .
pip install -e '.[all]'

# 方式二：使用 uv（推荐）
uv sync
```

> **⚠️ Office文档处理**：需要额外安装 [LibreOffice](https://www.libreoffice.org/download/download/)
> - **Windows**：从官网下载安装包
> - **macOS**：`brew install --cask libreoffice`
> - **Ubuntu/Debian**：`sudo apt-get install libreoffice`

### 4. 安装前端依赖

```bash
cd frontend
npm install
```

### 5. 启动服务

**启动后端（终端1）：**

```bash
# 在项目根目录
cd backend
python -m uvicorn app.main:app --host 0.0.0.0 --port 9621 --reload
```

**启动前端（终端2）：**

```bash
# 在 frontend 目录
cd frontend
npm run dev
```

### 6. 访问应用

打开浏览器访问：**http://localhost:5173**

---

## 📖 使用示例

### Python API 使用

#### 1. 端到端文档处理

```python
import asyncio
from functools import partial
from raganything import RAGAnything, RAGAnythingConfig
from lightrag.llm.openai import openai_complete_if_cache, openai_embed
from lightrag.utils import EmbeddingFunc

async def main():
    api_key = "your-api-key"
    base_url = "your-base-url"  # 可选

    config = RAGAnythingConfig(
        working_dir="./rag_storage",
        parser="mineru",
        parse_method="auto",
        enable_image_processing=True,
        enable_table_processing=True,
        enable_equation_processing=True,
    )

    def llm_model_func(prompt, system_prompt=None, history_messages=[], **kwargs):
        return openai_complete_if_cache(
            "gpt-4o-mini", prompt,
            system_prompt=system_prompt,
            history_messages=history_messages,
            api_key=api_key, base_url=base_url, **kwargs,
        )

    def vision_model_func(prompt, system_prompt=None, history_messages=[], image_data=None, messages=None, **kwargs):
        if messages:
            return openai_complete_if_cache("gpt-4o", "", messages=messages, api_key=api_key, base_url=base_url, **kwargs)
        elif image_data:
            return openai_complete_if_cache("gpt-4o", "", messages=[
                {"role": "system", "content": system_prompt} if system_prompt else None,
                {"role": "user", "content": [
                    {"type": "text", "text": prompt},
                    {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{image_data}"}}
                ]} if image_data else {"role": "user", "content": prompt},
            ], api_key=api_key, base_url=base_url, **kwargs)
        else:
            return llm_model_func(prompt, system_prompt, history_messages, **kwargs)

    embedding_func = EmbeddingFunc(
        embedding_dim=1536, max_token_size=8192,
        func=partial(openai_embed.func, model="text-embedding-3-small", api_key=api_key, base_url=base_url),
    )

    rag = RAGAnything(
        config=config,
        llm_model_func=llm_model_func,
        vision_model_func=vision_model_func,
        embedding_func=embedding_func,
    )

    # 处理文档
    await rag.process_document_complete(
        file_path="path/to/document.pdf",
        output_dir="./output",
        parse_method="auto"
    )

    # 查询
    result = await rag.aquery("文档的主要内容是什么？", mode="hybrid")
    print("查询结果:", result)

if __name__ == "__main__":
    asyncio.run(main())
```

#### 2. 多模态查询

```python
# 包含表格数据的查询
table_result = await rag.aquery_with_multimodal(
    "比较这些性能指标与文档内容",
    multimodal_content=[{
        "type": "table",
        "table_data": """方法,准确率,速度
                        RAGAnything,95.2%,120ms
                        传统方法,87.3%,180ms""",
        "table_caption": "性能对比"
    }],
    mode="hybrid"
)

# 包含公式内容的查询
equation_result = await rag.aquery_with_multimodal(
    "解释这个公式及其与文档内容的相关性",
    multimodal_content=[{
        "type": "equation",
        "latex": "P(d|q) = \\frac{P(q|d) \\cdot P(d)}{P(q)}",
        "equation_caption": "文档相关性概率"
    }],
    mode="hybrid"
)
```

#### 3. 直接插入内容列表

```python
content_list = [
    {"type": "text", "text": "这是研究论文的引言部分。", "page_idx": 0},
    {"type": "image", "img_path": "/path/to/figure1.jpg", "image_caption": ["图1：系统架构"], "page_idx": 1},
    {"type": "table", "table_body": "| 方法 | 准确率 |\n|------|--------|\n| 我们的方法 | 95.2% |", "table_caption": ["性能对比"], "page_idx": 2},
    {"type": "equation", "latex": "E = mc^2", "text": "质能方程", "page_idx": 3},
]

await rag.insert_content_list(
    content_list=content_list,
    file_path="research_paper.pdf",
    display_stats=True
)
```

#### 4. 查询模式说明

```python
# 不同查询模式
result_hybrid = await rag.aquery("你的问题", mode="hybrid")   # 混合检索
result_local = await rag.aquery("你的问题", mode="local")     # 本地上下文
result_global = await rag.aquery("你的问题", mode="global")   # 全局知识
result_naive = await rag.aquery("你的问题", mode="naive")     # 向量搜索

# VLM增强查询（自动分析检索到的图片）
vlm_result = await rag.aquery("分析文档中的图表", mode="hybrid")
```

---

## 📁 项目结构

```
RAG-in-a-Box/
├── backend/                    # 后端服务
│   └── app/
│       ├── core/
│       │   └── config.py       # 配置模块
│       ├── models/
│       │   └── schemas.py      # 数据模型
│       ├── routers/
│       │   ├── documents.py    # 文档API
│       │   ├── query.py        # 查询API
│       │   └── graph.py        # 图谱API
│       ├── services/
│       │   └── rag_service.py  # RAG服务层
│       └── main.py             # FastAPI入口
├── frontend/                   # 前端应用 (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   └── Layout.tsx      # 布局组件
│   │   ├── pages/
│   │   │   ├── UploadPage.tsx      # 文档上传
│   │   │   ├── DocumentsPage.tsx   # 文档库
│   │   │   ├── QueryPage.tsx       # 智能查询
│   │   │   └── GraphPage.tsx       # 知识图谱
│   │   └── services/
│   │       └── api.ts          # API服务
│   └── package.json
├── raganything/                # RAG核心库
├── .env                        # 环境配置
├── .env.example                # 环境配置示例
└── README.md
```

---

## 🔧 API接口

后端提供以下REST API：

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/documents/upload` | 上传文档 |
| POST | `/api/documents/{file_id}/process` | 处理文档 |
| GET | `/api/documents` | 获取文档列表（支持?status=筛选） |
| DELETE | `/api/documents/{file_id}` | 删除文档 |
| POST | `/api/query` | 文本查询 |
| POST | `/api/query/multimodal` | 多模态查询 |
| GET | `/api/graph?limit=100` | 获取知识图谱数据 |
| WS | `/ws/progress/{file_id}` | WebSocket进度推送 |

---

## 🔧 配置详解

### 解析器选择

RAG-in-a-Box 支持多种解析器：

| 解析器 | 特点 | 适用场景 |
|--------|------|----------|
| MinerU | OCR能力强，支持GPU加速 | PDF、图像、复杂文档 |
| Docling | Office文档优化 | DOC/DOCX、PPT/PPTX |
| PaddleOCR | 专注于OCR | 图像PDF、扫描件 |

### 环境变量说明

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `HOST` | 服务监听地址 | `0.0.0.0` |
| `PORT` | 服务端口 | `9621` |
| `LLM_BINDING` | LLM提供商 | `openai` |
| `LLM_MODEL` | LLM模型名 | `gpt-4o-mini` |
| `VISION_MODEL` | 视觉模型名 | `gpt-4o` |
| `EMBEDDING_MODEL` | 嵌入模型名 | `text-embedding-3-small` |
| `EMBEDDING_DIM` | 嵌入维度 | `1536` |
| `ENABLE_LLM_CACHE` | 启用LLM缓存 | `true` |

---

## 🧪 支持的内容类型

### 文档格式

- **PDF** - 研究论文、报告、演示文稿
- **Office文档** - DOC、DOCX、PPT、PPTX、XLS、XLSX
- **图像** - JPG、PNG、BMP、TIFF、GIF、WebP
- **文本文件** - TXT、MD

### 多模态元素

- **图像** - 照片、图表、示意图、截图
- **表格** - 数据表、对比图、统计摘要
- **公式** - LaTeX格式的数学公式
- **通用内容** - 通过可扩展处理器支持的自定义内容类型

---

## 📖 引用

本项目基于以下研究：

```bibtex
@misc{guo2025raganythingallinoneragframework,
      title={RAG-Anything: All-in-One RAG Framework},
      author={Zirui Guo and Xubin Ren and Lingrui Xu and Jiahao Zhang and Chao Huang},
      year={2025},
      eprint={2510.12323},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2510.12323},
}
```

---

## 🔗 相关项目

- [RAG-Anything](https://github.com/HKUDS/RAG-Anything) - 本项目基于的原始RAG框架
- [LightRAG](https://github.com/HKUDS/LightRAG) - 轻量级RAG框架
- [MinerU](https://github.com/opendatalab/MinerU) - 文档解析工具
- [Docling](https://github.com/DS4SD/docling) - 文档解析器

---

## 🙏 致谢

本项目基于 [HKUDS/RAG-Anything](https://github.com/HKUDS/RAG-Anything) 开发，感谢原作者 [Zirui Guo](https://github.com/gzr003) 等人的出色工作。在原项目基础上，本项目增加了：

- 完整的 **React Web 前端界面**
- **FastAPI 后端服务**，提供RESTful API
- 简化的 **环境配置** 和部署流程
- 更友好的 **用户交互体验**

---

<div align="center">
  <div style="width: 100%; max-width: 600px; margin: 20px auto; padding: 20px; background: linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(0, 217, 255, 0.05) 100%); border-radius: 15px; border: 1px solid rgba(0, 217, 255, 0.2);">
    <div style="display: flex; justify-content: center; align-items: center; gap: 15px;">
      <span style="font-size: 24px;">⭐</span>
      <span style="color: #00d9ff; font-size: 18px;">感谢使用 RAG-in-a-Box!</span>
      <span style="font-size: 24px;">⭐</span>
    </div>
  </div>
</div>
