import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 300000, // 5 minutes for long operations
})

export interface DocumentUploadResponse {
  file_id: string
  filename: string
  file_path: string
  status: string
}

export interface DocumentStatusResponse {
  file_id: string
  filename: string
  status: string
  created_at: string
  error: string | null
}

export interface DocumentListItem {
  file_id: string
  filename: string
  status: string
  created_at: string
}

export interface QueryResponse {
  answer: string
  mode: string
  query: string
}

export interface MultimodalContentItem {
  type: 'image' | 'table' | 'equation'
  img_path?: string
  table_data?: string
  table_caption?: string
  latex?: string
  equation_caption?: string
}

export interface GraphNode {
  id: string
  label: string
  type: string
  properties: Record<string, string>
}

export interface GraphEdge {
  source: string
  target: string
  label: string
  weight: number
}

export interface GraphResponse {
  nodes: GraphNode[]
  edges: GraphEdge[]
}

// Document APIs
export const uploadDocument = async (file: File): Promise<DocumentUploadResponse> => {
  const formData = new FormData()
  formData.append('file', file)
  const { data } = await api.post('/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export const processDocument = async (fileId: string): Promise<{ message: string }> => {
  const { data } = await api.post(`/documents/${fileId}/process`)
  return data
}

export const getDocumentStatus = async (fileId: string): Promise<DocumentStatusResponse> => {
  const { data } = await api.get(`/documents/${fileId}/status`)
  return data
}

export const getDocuments = async (status?: string): Promise<{ documents: DocumentListItem[]; total: number }> => {
  const { data } = await api.get('/documents', { params: status ? { status } : {} })
  return data
}

export const deleteDocument = async (fileId: string): Promise<{ message: string }> => {
  const { data } = await api.delete(`/documents/${fileId}`)
  return data
}

// Query APIs
export const query = async (
  queryText: string,
  mode: string = 'mix',
  systemPrompt?: string
): Promise<QueryResponse> => {
  const { data } = await api.post('/query', {
    query: queryText,
    mode,
    system_prompt: systemPrompt,
  })
  return data
}

export const queryMultimodal = async (
  queryText: string,
  multimodalContent: MultimodalContentItem[],
  mode: string = 'mix'
): Promise<QueryResponse & { multimodal_count: number }> => {
  const { data } = await api.post('/query/multimodal', {
    query: queryText,
    multimodal_content: multimodalContent,
    mode,
  })
  return data
}

// Graph API
export const getGraph = async (limit: number = 100): Promise<GraphResponse> => {
  const { data } = await api.get('/graph', { params: { limit } })
  return data
}

// WebSocket for progress
export const createProgressWebSocket = (fileId: string): WebSocket => {
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
  const ws = new WebSocket(`${protocol}//${window.location.host}/api/documents/ws/progress/${fileId}`)
  return ws
}

export default api
