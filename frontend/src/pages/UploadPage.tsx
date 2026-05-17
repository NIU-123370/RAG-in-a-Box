import { useState, useRef, useCallback } from 'react'
import { uploadDocument, processDocument, createProgressWebSocket } from '../services/api'

interface ProgressState {
  percentage: number
  step: string
  type: 'idle' | 'uploading' | 'processing' | 'completed' | 'error'
  error?: string
}

export default function UploadPage() {
  const [progress, setProgress] = useState<ProgressState>({ percentage: 0, step: '', type: 'idle' })
  const [filename, setFilename] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFile = useCallback(async (file: File) => {
    setFilename(file.name)
    setProgress({ percentage: 0, step: 'UPLOADING...', type: 'uploading' })

    try {
      const result = await uploadDocument(file)
      setProgress({ percentage: 30, step: 'UPLOAD COMPLETE, PROCESSING...', type: 'processing' })

      await processDocument(result.file_id)

      const ws = createProgressWebSocket(result.file_id)
      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data)
        if (msg.type === 'progress') {
          setProgress({ percentage: msg.percentage || 50, step: msg.current_step || 'PROCESSING...', type: 'processing' })
        } else if (msg.type === 'completed') {
          setProgress({ percentage: 100, step: 'COMPLETE', type: 'completed' })
          ws.close()
        } else if (msg.type === 'error') {
          setProgress({ percentage: 0, step: '', type: 'error', error: msg.error })
          ws.close()
        }
      }
      ws.onerror = () => {
        setProgress({ percentage: 50, step: 'PROCESSING (POLLING)...', type: 'processing' })
      }
    } catch (err: any) {
      setProgress({ percentage: 0, step: '', type: 'error', error: err.response?.data?.detail || err.message })
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleClick = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }, [handleFile])

  return (
    <div>
      {/* Page Header - HUD style */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-1 h-6 bg-[var(--neon-cyan)] rounded-full shadow-[0_0_8px_rgba(8,145,178,0.2)]" />
          <h1 className="text-2xl font-bold tracking-wider gradient-text" style={{ fontFamily: 'var(--font-display)' }}>
            DOCUMENT UPLOAD
          </h1>
        </div>
        <p className="text-[var(--text-secondary)] text-sm ml-4 tracking-wide">
          上传文档，自动解析并构建知识图谱
        </p>
      </div>

      {/* Drop Zone - HUD style */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleClick}
        className={`relative rounded-xl border-2 border-dashed p-16 text-center cursor-pointer transition-all duration-300 hud-corners ${
          isDragging
            ? 'border-[var(--neon-cyan)] bg-[var(--neon-cyan)]/[0.04] shadow-[var(--shadow-neon)]'
            : 'border-[var(--border-default)] hover:border-[var(--neon-cyan)]/40 hover:bg-[var(--bg-tertiary)] hover:shadow-[0_0_20px_rgba(8,145,178,0.06)]'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileInput}
          accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png,.gif,.bmp,.webp,.txt,.md"
          className="hidden"
        />

        {/* Upload Icon */}
        <div className="w-20 h-20 mx-auto mb-6 rounded-xl bg-[var(--neon-cyan)]/[0.06] border border-[var(--neon-cyan)]/15 flex items-center justify-center">
          <svg className="w-10 h-10 text-[var(--neon-cyan)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
        </div>

        <p className="text-base font-semibold text-[var(--text-primary)] mb-2 tracking-wide">
          拖拽文件到此处，或点击选择
        </p>
        <p className="text-xs text-[var(--text-muted)] font-mono">
          SUPPORTED: PDF / OFFICE / IMAGES / TEXT // MAX 100MB
        </p>
      </div>

      {/* Progress - HUD style */}
      {progress.type !== 'idle' && (
        <div className="mt-8 tech-card p-6 shadow-[var(--shadow-md)] animate-fade-in-up hud-corners">
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
              progress.type === 'completed' ? 'bg-[var(--neon-green)]/10 border-[var(--neon-green)]/20' :
              progress.type === 'error' ? 'bg-[var(--red-500)]/10 border-[var(--red-500)]/20' :
              'bg-[var(--neon-cyan)]/10 border-[var(--neon-cyan)]/20'
            }`}>
              {progress.type === 'completed' ? (
                <svg className="w-5 h-5 text-[var(--neon-green)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              ) : progress.type === 'error' ? (
                <svg className="w-5 h-5 text-[var(--red-500)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-[var(--neon-cyan)] animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                </svg>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[var(--text-primary)] truncate font-mono">{filename}</p>
              <p className="text-[10px] text-[var(--text-muted)] mt-0.5 font-mono tracking-wider">
                {progress.type === 'completed' ? 'STATUS: COMPLETE' :
                 progress.type === 'error' ? 'STATUS: FAILED' :
                 progress.step}
              </p>
            </div>
            <span className={`text-sm font-bold font-mono ${
              progress.type === 'completed' ? 'text-[var(--neon-green)]' :
              progress.type === 'error' ? 'text-[var(--red-500)]' :
              'text-[var(--neon-cyan)]'
            }`}>
              {progress.type === 'completed' ? '100%' :
               progress.type === 'error' ? 'ERR' :
               `${Math.round(progress.percentage)}%`}
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-[var(--bg-tertiary)] rounded-full h-1.5 overflow-hidden border border-[var(--border-default)]">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${
                progress.type === 'completed' ? 'bg-[var(--neon-green)] shadow-[0_0_8px_rgba(16,185,129,0.2)]' :
                progress.type === 'error' ? 'bg-[var(--red-500)]' :
                'progress-gradient'
              }`}
              style={{ width: `${progress.percentage}%` }}
            />
          </div>

          {progress.error && (
            <p className="text-xs text-[var(--red-500)] mt-4 bg-[var(--red-500)]/[0.04] rounded-lg px-4 py-3 border border-[var(--red-500)]/15 font-mono">
              ERROR: {progress.error}
            </p>
          )}

          {progress.type === 'completed' && (
            <div className="mt-6 flex gap-3">
              <a
                href="/query"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--neon-cyan)]/[0.08] text-[var(--neon-cyan)] border border-[var(--neon-cyan)]/20 rounded-lg text-xs font-medium hover:bg-[var(--neon-cyan)]/[0.15] hover:border-[var(--neon-cyan)]/40 transition-all font-mono tracking-wider"
              >
                START QUERY
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a
                href="/documents"
                className="inline-flex items-center px-5 py-2.5 bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border-default)] rounded-lg text-xs font-medium hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] transition-colors font-mono tracking-wider"
              >
                VIEW DOCUMENTS
              </a>
            </div>
          )}
        </div>
      )}

      {/* Supported formats info */}
      <div className="mt-10 grid grid-cols-4 gap-4">
        {[
          { icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          ), label: 'PDF 文档', ext: '.pdf' },
          { icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
            </svg>
          ), label: 'Office 文档', ext: '.docx .pptx .xlsx' },
          { icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
          ), label: '图片文件', ext: '.jpg .png .gif .webp' },
          { icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
            </svg>
          ), label: '文本文件', ext: '.txt .md' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-default)] glow-hover transition-all group">
            <div className="w-10 h-10 rounded-lg bg-[var(--neon-cyan)]/[0.06] border border-[var(--neon-cyan)]/10 flex items-center justify-center text-[var(--neon-cyan)] group-hover:border-[var(--neon-cyan)]/30 transition-colors">
              {item.icon}
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">{item.label}</p>
              <p className="text-[10px] text-[var(--text-muted)] font-mono">{item.ext}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
