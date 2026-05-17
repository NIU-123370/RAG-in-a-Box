import { useState, useEffect, useCallback } from 'react'
import { getDocuments, deleteDocument, type DocumentListItem } from '../services/api'

const STATUS_CONFIG: Record<string, { bg: string; text: string; dot: string; label: string; tag: string }> = {
  pending: { bg: 'bg-[var(--amber-500)]/10', text: 'text-[var(--amber-500)]', dot: 'bg-[var(--amber-500)]', label: 'QUEUED', tag: 'tag-amber' },
  processing: { bg: 'bg-[var(--neon-blue)]/10', text: 'text-[var(--neon-blue)]', dot: 'bg-[var(--neon-blue)]', label: 'PROCESSING', tag: 'tag-blue' },
  completed: { bg: 'bg-[var(--neon-green)]/10', text: 'text-[var(--neon-green)]', dot: 'bg-[var(--neon-green)]', label: 'READY', tag: 'tag-green' },
  failed: { bg: 'bg-[var(--red-500)]/10', text: 'text-[var(--red-500)]', dot: 'bg-[var(--red-500)]', label: 'FAILED', tag: 'tag-red' },
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<DocumentListItem[]>([])
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const fetchDocuments = useCallback(async () => {
    setLoading(true)
    try {
      const result = await getDocuments(statusFilter || undefined)
      setDocuments(result.documents)
    } catch (err) {
      console.error('Failed to fetch documents:', err)
    } finally {
      setLoading(false)
    }
  }, [statusFilter])

  useEffect(() => {
    fetchDocuments()
  }, [fetchDocuments])

  const handleDelete = async (fileId: string) => {
    try {
      await deleteDocument(fileId)
      setDocuments((prev) => prev.filter((d) => d.file_id !== fileId))
      setDeleteConfirm(null)
    } catch (err) {
      console.error('Failed to delete document:', err)
    }
  }

  const getFileIcon = (filename: string) => {
    const ext = filename.split('.').pop()?.toLowerCase()
    if (ext === 'pdf') return (
      <svg className="w-5 h-5 text-[var(--red-500)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    )
    if (['doc', 'docx'].includes(ext || '')) return (
      <svg className="w-5 h-5 text-[var(--neon-blue)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
      </svg>
    )
    if (['xls', 'xlsx'].includes(ext || '')) return (
      <svg className="w-5 h-5 text-[var(--neon-green)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125M13.125 12h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125M20.625 12c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5M12 14.625v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 14.625c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m0 0v.375" />
      </svg>
    )
    if (['ppt', 'pptx'].includes(ext || '')) return (
      <svg className="w-5 h-5 text-[var(--orange-500)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
      </svg>
    )
    if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(ext || '')) return (
      <svg className="w-5 h-5 text-[var(--neon-purple)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    )
    return (
      <svg className="w-5 h-5 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12H9.75m3 0H9.75m3 0h.008v.008H12.75v-.008zm0 3H9.75m3 0h.008v.008H12.75v-.008zm0 3H9.75m3 0h.008v.008H12.75v-.008zM3.375 5.25c-.621 0-1.125.504-1.125 1.125v13.5c0 .621.504 1.125 1.125 1.125h16.5c.621 0 1.125-.504 1.125-1.125V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
      </svg>
    )
  }

  return (
    <div>
      {/* Page Header - HUD style */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-6 bg-[var(--neon-cyan)] rounded-full shadow-[0_0_8px_rgba(8,145,178,0.2)]" />
            <h1 className="text-2xl font-bold tracking-wider gradient-text" style={{ fontFamily: 'var(--font-display)' }}>
              DOCUMENTS
            </h1>
          </div>
          <p className="text-[var(--text-secondary)] text-sm ml-4">
            共 <span className="text-[var(--neon-cyan)] font-mono">{documents.length}</span> 个文档
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-secondary)] text-xs px-4 py-2.5 pr-10 rounded-lg focus:border-[var(--neon-cyan)] focus:outline-none transition-colors cursor-pointer font-mono"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%230891b2' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 6l3.5 3.5L11.5 6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
          >
            <option value="">ALL STATUS</option>
            <option value="pending">QUEUED</option>
            <option value="processing">PROCESSING</option>
            <option value="completed">READY</option>
            <option value="failed">FAILED</option>
          </select>
          <button
            onClick={fetchDocuments}
            className="p-2.5 rounded-lg border border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--neon-cyan)] hover:border-[var(--neon-cyan)]/30 hover:bg-[var(--neon-cyan)]/[0.04] transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
            </svg>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-24">
          <div className="w-10 h-10 mx-auto rounded-lg border-2 border-[var(--neon-cyan)] border-t-transparent animate-spin" />
          <p className="text-xs text-[var(--text-muted)] mt-4 font-mono tracking-wider">LOADING DATA...</p>
        </div>
      ) : documents.length === 0 ? (
        <div className="text-center py-24">
          <div className="w-20 h-20 mx-auto mb-6 rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border-default)] flex items-center justify-center">
            <svg className="w-10 h-10 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </div>
          <p className="text-base font-semibold text-[var(--text-primary)]">暂无文档</p>
          <p className="text-xs text-[var(--text-muted)] mt-1 font-mono">UPLOAD DOCUMENTS TO BUILD KNOWLEDGE BASE</p>
          <a
            href="/"
            className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 bg-[var(--neon-cyan)]/[0.08] text-[var(--neon-cyan)] border border-[var(--neon-cyan)]/20 rounded-lg text-xs font-medium hover:bg-[var(--neon-cyan)]/[0.15] hover:border-[var(--neon-cyan)]/40 transition-all font-mono tracking-wider"
          >
            UPLOAD
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </a>
        </div>
      ) : (
        <div className="space-y-2">
          {documents.map((doc, index) => {
            const status = STATUS_CONFIG[doc.status] || STATUS_CONFIG.pending
            return (
              <div
                key={doc.file_id}
                className="group tech-card p-4 glow-hover transition-all duration-200 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.04}s`, opacity: 0 }}
              >
                <div className="flex items-center gap-4">
                  {/* File icon */}
                  <div className="w-10 h-10 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] flex items-center justify-center flex-shrink-0">
                    {getFileIcon(doc.filename)}
                  </div>

                  {/* File info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {doc.filename}
                    </p>
                    <p className="text-[10px] text-[var(--text-muted)] mt-0.5 font-mono">
                      {new Date(doc.created_at).toLocaleString('zh-CN', {
                        year: 'numeric', month: '2-digit', day: '2-digit',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                  </div>

                  {/* Status badge - HUD style */}
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-mono tracking-wider ${status.tag}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${status.dot} ${doc.status === 'processing' ? 'animate-pulse' : ''}`} />
                    {status.label}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {deleteConfirm === doc.file_id ? (
                      <>
                        <button
                          onClick={() => handleDelete(doc.file_id)}
                          className="px-3 py-1.5 bg-[var(--red-500)]/[0.06] text-[var(--red-500)] border border-[var(--red-500)]/15 text-[10px] font-mono tracking-wider rounded-md hover:bg-[var(--red-500)]/[0.12] transition-colors"
                        >
                          CONFIRM
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(null)}
                          className="px-3 py-1.5 text-[var(--text-muted)] text-[10px] font-mono tracking-wider hover:text-[var(--text-primary)] transition-colors"
                        >
                          CANCEL
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirm(doc.file_id)}
                        className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--red-500)] hover:bg-[var(--red-500)]/[0.04] opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
