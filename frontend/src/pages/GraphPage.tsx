import { useState, useEffect, useCallback, useRef } from 'react'
import { getGraph, type GraphNode, type GraphEdge } from '../services/api'

const NODE_COLORS = [
  '#0891B2', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6',
  '#EC4899', '#06B6D4', '#F97316', '#6366F1', '#14B8A6',
]

function getNodeColor(type: string): string {
  let hash = 0
  for (let i = 0; i < type.length; i++) {
    hash = type.charCodeAt(i) + ((hash << 5) - hash)
  }
  return NODE_COLORS[Math.abs(hash) % NODE_COLORS.length]
}

export default function GraphPage() {
  const [nodes, setNodes] = useState<GraphNode[]>([])
  const [edges, setEdges] = useState<GraphEdge[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [limit, setLimit] = useState(100)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const fetchGraph = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getGraph(limit)
      setNodes(data.nodes)
      setEdges(data.edges)
    } catch (err) {
      console.error('Failed to fetch graph:', err)
    } finally {
      setLoading(false)
    }
  }, [limit])

  useEffect(() => { fetchGraph() }, [fetchGraph])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container || nodes.length === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const w = container.clientWidth
    const h = Math.max(500, Math.min(w * 0.6, 700))
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    ctx.scale(dpr, dpr)

    const pos = new Map<string, { x: number; y: number; vx: number; vy: number }>()

    nodes.forEach((node) => {
      pos.set(node.id, { x: Math.random() * w * 0.8 + w * 0.1, y: Math.random() * h * 0.8 + h * 0.1, vx: 0, vy: 0 })
    })

    for (let iter = 0; iter < 80; iter++) {
      const arr = Array.from(pos.values())
      for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
          const dx = arr[j].x - arr[i].x, dy = arr[j].y - arr[i].y
          const dist = Math.sqrt(dx * dx + dy * dy) || 1
          const f = 1000 / (dist * dist)
          arr[i].vx -= (dx / dist) * f; arr[i].vy -= (dy / dist) * f
          arr[j].vx += (dx / dist) * f; arr[j].vy += (dy / dist) * f
        }
      }
      edges.forEach((e) => {
        const s = pos.get(e.source), t = pos.get(e.target)
        if (s && t) {
          const dx = t.x - s.x, dy = t.y - s.y, dist = Math.sqrt(dx * dx + dy * dy) || 1
          const f = dist * 0.006
          s.vx += (dx / dist) * f; s.vy += (dy / dist) * f
          t.vx -= (dx / dist) * f; t.vy -= (dy / dist) * f
        }
      })
      arr.forEach((p) => { p.vx *= 0.85; p.vy *= 0.85; p.x = Math.max(30, Math.min(w - 30, p.x + p.vx)); p.y = Math.max(30, Math.min(h - 30, p.y + p.vy)) })
    }

    ctx.clearRect(0, 0, w, h)

    // Edges - subtle for light mode
    edges.forEach((e) => {
      const s = pos.get(e.source), t = pos.get(e.target)
      if (s && t) {
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(t.x, t.y)
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.06)'; ctx.lineWidth = 1; ctx.stroke()
      }
    })

    // Nodes
    nodes.forEach((node) => {
      const p = pos.get(node.id)
      if (!p) return
      const isSel = selectedNode?.id === node.id
      const isMatch = searchQuery && node.label.toLowerCase().includes(searchQuery.toLowerCase())
      const r = isSel ? 7 : 4.5
      const color = getNodeColor(node.type)

      // Glow for selected/matched
      if (isSel) {
        ctx.beginPath(); ctx.arc(p.x, p.y, 16, 0, Math.PI * 2)
        ctx.fillStyle = color + '15'; ctx.fill()
        ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, Math.PI * 2)
        ctx.fillStyle = color + '08'; ctx.fill()
      }

      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.globalAlpha = isSel ? 1 : isMatch ? 0.9 : 0.6
      ctx.fill()
      ctx.globalAlpha = 1

      if (isSel || isMatch || nodes.length < 30) {
        ctx.fillStyle = '#64748b'
        ctx.font = '500 10px "Exo 2", sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(node.label.slice(0, 16), p.x, p.y - 10)
      }
    })
  }, [nodes, edges, selectedNode, searchQuery])

  const filteredNodes = searchQuery ? nodes.filter((n) => n.label.toLowerCase().includes(searchQuery.toLowerCase())) : []

  // Get unique types for legend
  const nodeTypes = [...new Set(nodes.map(n => n.type))]

  return (
    <div>
      {/* Page Header - HUD style */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-6 bg-[var(--neon-cyan)] rounded-full shadow-[0_0_8px_rgba(8,145,178,0.2)]" />
            <h1 className="text-2xl font-bold tracking-wider gradient-text" style={{ fontFamily: 'var(--font-display)' }}>
              KNOWLEDGE GRAPH
            </h1>
          </div>
          <p className="text-[var(--text-secondary)] text-sm ml-4">
            <span className="text-[var(--neon-cyan)] font-mono">{nodes.length}</span> 节点 · <span className="text-[var(--neon-cyan)] font-mono">{edges.length}</span> 关系
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <svg className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索节点..."
              className="w-52 bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] text-xs pl-10 pr-4 py-2.5 rounded-lg focus:border-[var(--neon-cyan)] focus:outline-none transition-colors placeholder-[var(--text-placeholder)] font-mono"
            />
          </div>
          <select
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className="appearance-none bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-secondary)] text-xs px-4 py-2.5 pr-10 rounded-lg focus:border-[var(--neon-cyan)] focus:outline-none transition-colors cursor-pointer font-mono"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%230891b2' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 6l3.5 3.5L11.5 6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
          >
            <option value={50}>50 NODES</option>
            <option value={100}>100 NODES</option>
            <option value={200}>200 NODES</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-24">
          <div className="w-10 h-10 mx-auto rounded-lg border-2 border-[var(--neon-cyan)] border-t-transparent animate-spin" />
          <p className="text-xs text-[var(--text-muted)] mt-4 font-mono tracking-wider">BUILDING GRAPH...</p>
        </div>
      ) : nodes.length === 0 ? (
        <div className="text-center py-24">
          <div className="w-20 h-20 mx-auto mb-6 rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border-default)] flex items-center justify-center">
            <svg className="w-10 h-10 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
            </svg>
          </div>
          <p className="text-base font-semibold text-[var(--text-primary)]">暂无图谱数据</p>
          <p className="text-xs text-[var(--text-muted)] mt-1 font-mono">PROCESS DOCUMENTS TO BUILD KNOWLEDGE GRAPH</p>
        </div>
      ) : (
        <div className="flex gap-6">
          {/* Canvas */}
          <div ref={containerRef} className="flex-1 tech-card overflow-hidden shadow-[var(--shadow-sm)] hud-corners">
            <canvas ref={canvasRef} className="w-full cursor-crosshair" />
            {/* Legend */}
            {nodeTypes.length > 0 && (
              <div className="flex flex-wrap gap-3 px-5 py-3 border-t border-[var(--border-default)] bg-[var(--bg-tertiary)]">
                {nodeTypes.map((type) => (
                  <div key={type} className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: getNodeColor(type) }} />
                    <span className="text-[10px] text-[var(--text-muted)] font-mono">{type}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Detail Panel - HUD style */}
          {selectedNode && (
            <div className="w-72 tech-card p-6 shadow-[var(--shadow-md)] animate-slide-in-right flex-shrink-0 hud-corners">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)]">NODE DETAILS</h3>
                <button
                  onClick={() => setSelectedNode(null)}
                  className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full" style={{ background: getNodeColor(selectedNode.type) }} />
                  <span className="text-[10px] font-mono tracking-wider text-[var(--text-muted)] px-2 py-0.5 bg-[var(--bg-tertiary)] rounded-md border border-[var(--border-default)]">
                    {selectedNode.type}
                  </span>
                </div>
                <p className="text-base font-semibold text-[var(--text-primary)]">{selectedNode.label}</p>
              </div>

              {Object.entries(selectedNode.properties).length > 0 && (
                <div>
                  <h4 className="text-[10px] font-mono tracking-wider text-[var(--text-muted)] mb-3">PROPERTIES</h4>
                  <div className="space-y-2">
                    {Object.entries(selectedNode.properties).map(([k, v]) => (
                      <div key={k} className="bg-[var(--bg-tertiary)] rounded-lg px-4 py-3 border border-[var(--border-default)]">
                        <span className="text-[10px] text-[var(--text-muted)] font-mono tracking-wider block mb-0.5">{k}</span>
                        <span className="text-sm text-[var(--text-primary)]">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Search results */}
      {searchQuery && filteredNodes.length > 0 && (
        <div className="mt-6 tech-card p-5 shadow-[var(--shadow-sm)] animate-fade-in">
          <span className="text-[10px] font-mono tracking-wider text-[var(--text-muted)]">
            MATCH RESULTS ({filteredNodes.length})
          </span>
          <div className="flex flex-wrap gap-2 mt-3">
            {filteredNodes.slice(0, 20).map((node) => (
              <button
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className="inline-flex items-center gap-2 px-3 py-2 bg-[var(--bg-tertiary)] text-[var(--text-primary)] text-xs font-mono rounded-lg border border-[var(--border-default)] hover:border-[var(--neon-cyan)]/30 hover:shadow-[0_0_8px_rgba(8,145,178,0.08)] transition-all"
              >
                <div className="w-2 h-2 rounded-full" style={{ background: getNodeColor(node.type) }} />
                {node.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
