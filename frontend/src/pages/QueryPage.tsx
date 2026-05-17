import { useState, useCallback } from 'react'
import ReactMarkdown from 'react-markdown'
import { query as executeQuery, queryMultimodal, type MultimodalContentItem } from '../services/api'

const MODES = [
  { value: 'local', label: 'LOCAL', desc: 'Local context' },
  { value: 'global', label: 'GLOBAL', desc: 'Global knowledge' },
  { value: 'hybrid', label: 'HYBRID', desc: 'Combined' },
  { value: 'naive', label: 'NAIVE', desc: 'Vector search' },
  { value: 'mix', label: 'MIX', desc: 'All modes' },
]

interface HistoryItem {
  query: string
  answer: string
  mode: string
  timestamp: Date
}

export default function QueryPage() {
  const [queryText, setQueryText] = useState('')
  const [mode, setMode] = useState('mix')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [multimodalContent, setMultimodalContent] = useState<MultimodalContentItem[]>([])
  const [showMultimodal, setShowMultimodal] = useState(false)
  const [tableInput, setTableInput] = useState('')
  const [equationInput, setEquationInput] = useState('')

  const handleSubmit = useCallback(async () => {
    if (!queryText.trim() || loading) return
    setLoading(true)
    setError('')
    setAnswer('')
    try {
      let result
      if (multimodalContent.length > 0) {
        result = await queryMultimodal(queryText, multimodalContent, mode)
      } else {
        result = await executeQuery(queryText, mode)
      }
      setAnswer(result.answer)
      setHistory((prev) => [{ query: queryText, answer: result.answer, mode, timestamp: new Date() }, ...prev.slice(0, 9)])
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message)
    } finally {
      setLoading(false)
    }
  }, [queryText, mode, multimodalContent, loading])

  return (
    <div>
      {/* Page Header - HUD style */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-1 h-6 bg-[var(--neon-cyan)] rounded-full shadow-[0_0_8px_rgba(8,145,178,0.2)]" />
          <h1 className="text-2xl font-bold tracking-wider gradient-text" style={{ fontFamily: 'var(--font-display)' }}>
            NEURAL QUERY
          </h1>
        </div>
        <p className="text-[var(--text-secondary)] text-sm ml-4 tracking-wide">
          基于知识图谱的多模式语义检索
        </p>
      </div>

      {/* Query Input Card - HUD style */}
      <div className="tech-card p-6 shadow-[var(--shadow-sm)] hud-corners">
        {/* Mode selector */}
        <div className="flex items-center gap-3 mb-5">
          <span className="text-[10px] text-[var(--text-muted)] font-mono tracking-wider">MODE:</span>
          <div className="flex gap-1 p-1 bg-[var(--bg-tertiary)] rounded-lg border border-[var(--border-default)]">
            {MODES.map((m) => (
              <button
                key={m.value}
                onClick={() => setMode(m.value)}
                className={`px-3 py-1.5 text-[10px] font-mono tracking-wider rounded-md transition-all duration-200 ${
                  mode === m.value
                    ? 'bg-[var(--neon-cyan)]/[0.08] text-[var(--neon-cyan)] border border-[var(--neon-cyan)]/20 shadow-[0_0_8px_rgba(8,145,178,0.08)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] border border-transparent'
                }`}
                title={m.desc}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Multimodal chips */}
        {multimodalContent.length > 0 && (
          <div className="flex gap-2 mb-4 flex-wrap">
            {multimodalContent.map((item, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--neon-purple)]/[0.06] text-[var(--neon-purple)] border border-[var(--neon-purple)]/15 rounded-md text-[10px] font-mono">
                {item.type === 'table' ? 'TABLE' : 'EQUATION'}: {(item.type === 'table' ? item.table_data : item.latex)?.slice(0, 20)}...
                <button onClick={() => setMultimodalContent((prev) => prev.filter((_, idx) => idx !== i))} className="ml-1 hover:text-[var(--red-500)] transition-colors">×</button>
              </span>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <textarea
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit() } }}
              placeholder="输入你的问题..."
              className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] placeholder-[var(--text-placeholder)] px-5 py-4 rounded-lg resize-none focus:border-[var(--neon-cyan)] focus:bg-[var(--bg-secondary)] focus:outline-none focus:shadow-[0_0_10px_rgba(8,145,178,0.08)] transition-all text-sm leading-relaxed"
              rows={3}
            />
          </div>
          <div className="flex flex-col gap-2">
            <button
              onClick={handleSubmit}
              disabled={loading || !queryText.trim()}
              className="flex-1 px-6 py-3 bg-[var(--neon-cyan)]/[0.08] text-[var(--neon-cyan)] border border-[var(--neon-cyan)]/20 text-xs font-mono tracking-wider rounded-lg hover:bg-[var(--neon-cyan)]/[0.15] hover:border-[var(--neon-cyan)]/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              {loading ? (
                <svg className="w-5 h-5 animate-spin mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                </svg>
              ) : (
                'QUERY'
              )}
            </button>
            <button
              onClick={() => setShowMultimodal(!showMultimodal)}
              className={`px-4 py-2.5 border text-[10px] font-mono tracking-wider rounded-lg transition-colors ${
                showMultimodal
                  ? 'border-[var(--neon-purple)]/20 bg-[var(--neon-purple)]/[0.06] text-[var(--neon-purple)]'
                  : 'border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
              }`}
            >
              + MULTIMODAL
            </button>
          </div>
        </div>

        {/* Multimodal panel */}
        {showMultimodal && (
          <div className="mt-4 p-5 bg-[var(--bg-tertiary)] rounded-lg border border-[var(--border-default)] space-y-4 animate-fade-in">
            <div>
              <label className="text-[10px] font-mono tracking-wider text-[var(--text-muted)] block mb-2">TABLE DATA (CSV)</label>
              <textarea
                value={tableInput}
                onChange={(e) => setTableInput(e.target.value)}
                placeholder="Name,Age\nAlice,25"
                className="w-full bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] px-4 py-3 rounded-lg text-xs font-mono focus:border-[var(--neon-cyan)] focus:outline-none transition-colors"
                rows={3}
              />
              <button
                onClick={() => {
                  if (tableInput.trim()) {
                    setMultimodalContent((prev) => [...prev, { type: 'table', table_data: tableInput }])
                    setTableInput('')
                    setShowMultimodal(false)
                  }
                }}
                className="mt-2 px-4 py-1.5 bg-[var(--neon-cyan)]/[0.08] text-[var(--neon-cyan)] border border-[var(--neon-cyan)]/20 text-[10px] font-mono tracking-wider rounded-md hover:bg-[var(--neon-cyan)]/[0.15] transition-colors"
              >
                ADD
              </button>
            </div>
            <div>
              <label className="text-[10px] font-mono tracking-wider text-[var(--text-muted)] block mb-2">LATEX EQUATION</label>
              <input
                value={equationInput}
                onChange={(e) => setEquationInput(e.target.value)}
                placeholder="E = mc^2"
                className="w-full bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] px-4 py-3 rounded-lg text-xs font-mono focus:border-[var(--neon-cyan)] focus:outline-none transition-colors"
              />
              <button
                onClick={() => {
                  if (equationInput.trim()) {
                    setMultimodalContent((prev) => [...prev, { type: 'equation', latex: equationInput }])
                    setEquationInput('')
                    setShowMultimodal(false)
                  }
                }}
                className="mt-2 px-4 py-1.5 bg-[var(--neon-cyan)]/[0.08] text-[var(--neon-cyan)] border border-[var(--neon-cyan)]/20 text-[10px] font-mono tracking-wider rounded-md hover:bg-[var(--neon-cyan)]/[0.15] transition-colors"
              >
                ADD
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="mt-4 p-4 bg-[var(--red-500)]/[0.04] border border-[var(--red-500)]/15 rounded-lg text-[var(--red-500)] text-xs animate-fade-in flex items-center gap-3 font-mono">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
          ERROR: {error}
        </div>
      )}

      {/* Answer */}
      {answer && (
        <div className="mt-6 tech-card p-8 shadow-[var(--shadow-sm)] animate-fade-in-up hud-corners">
          <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[var(--border-default)]">
            <div className="w-8 h-8 rounded-lg bg-[var(--neon-cyan)]/[0.06] border border-[var(--neon-cyan)]/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-[var(--neon-cyan)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
              </svg>
            </div>
            <span className="text-xs font-mono tracking-wider text-[var(--text-muted)]">QUERY RESULT</span>
          </div>
          <div className="prose-rag">
            <ReactMarkdown>{answer}</ReactMarkdown>
          </div>
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)] mb-4">QUERY HISTORY</h3>
          <div className="space-y-2">
            {history.map((item, i) => (
              <div
                key={i}
                onClick={() => { setQueryText(item.query); setMode(item.mode); setAnswer(item.answer) }}
                className="flex items-center justify-between px-5 py-3.5 bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-lg cursor-pointer glow-hover transition-all animate-fade-in-up"
                style={{ animationDelay: `${i * 0.04}s`, opacity: 0 }}
              >
                <span className="text-sm text-[var(--text-primary)] truncate flex-1">{item.query}</span>
                <span className="text-[10px] text-[var(--text-muted)] ml-4 flex-shrink-0 px-2.5 py-1 bg-[var(--bg-tertiary)] rounded-md border border-[var(--border-default)] font-mono tracking-wider">
                  {MODES.find(m => m.value === item.mode)?.label || item.mode}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
