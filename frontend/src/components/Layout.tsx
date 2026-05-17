import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'

const navItems = [
  { to: '/', label: '文档上传', icon: 'upload' },
  { to: '/documents', label: '文档库', icon: 'docs' },
  { to: '/query', label: '智能查询', icon: 'query' },
  { to: '/graph', label: '知识图谱', icon: 'graph' },
]

function NavIcon({ type }: { type: string }) {
  const icons: Record<string, JSX.Element> = {
    upload: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
      </svg>
    ),
    docs: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    query: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
    graph: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
  }
  return icons[type] || null
}

export default function Layout() {
  const location = useLocation()
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }))
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] tech-grid-bg tech-scan">
      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="particle" style={{ top: '15%', left: '8%' }} />
        <div className="particle" style={{ top: '35%', left: '85%' }} />
        <div className="particle" style={{ top: '60%', left: '20%' }} />
        <div className="particle" style={{ top: '80%', left: '70%' }} />
        <div className="particle" style={{ top: '25%', left: '50%' }} />
      </div>

      {/* Top Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav' : 'bg-[var(--bg-primary)]/80 backdrop-blur-sm'
        }`}
      >
        {/* Top accent line */}
        <div className="h-[2px] bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent opacity-30" />

        <div className="max-w-[1400px] mx-auto px-8 h-14 flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--neon-cyan)]/10 to-[var(--neon-blue)]/10 border border-[var(--neon-cyan)]/20 flex items-center justify-center transition-all duration-300 group-hover:border-[var(--neon-cyan)]/40 group-hover:shadow-[0_0_12px_rgba(8,145,178,0.15)]">
                <span className="text-[var(--neon-cyan)] text-xs font-bold" style={{ fontFamily: 'var(--font-display)' }}>R</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-wider gradient-text" style={{ fontFamily: 'var(--font-display)' }}>
                RAG-IN-A-BOX
              </span>
              <span className="text-[10px] text-[var(--text-muted)] tracking-widest uppercase">
                Knowledge System
              </span>
            </div>
          </NavLink>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-[var(--neon-cyan)] bg-[var(--neon-cyan)]/[0.06] nav-active-glow border border-[var(--neon-cyan)]/15'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] border border-transparent'
                  } ${mounted ? 'animate-fade-in' : 'opacity-0'}`
                }
                style={mounted ? { animationDelay: `${navItems.indexOf(item) * 0.05}s` } : undefined}
              >
                <NavIcon type={item.icon} />
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right side - HUD style */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 text-[10px] text-[var(--text-muted)] font-mono">
              <span className="tracking-wider">{time}</span>
              <div className="w-px h-3 bg-[var(--border-default)]" />
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--neon-green)] animate-pulse" />
                <span className="text-[var(--neon-green)]">ONLINE</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-14 relative z-10">
        <div className="max-w-[1400px] mx-auto px-8 py-8">
          {mounted && (
            <div key={location.pathname} className="animate-fade-in-up">
              <Outlet />
            </div>
          )}
        </div>
      </main>

      {/* Footer - HUD style */}
      <footer className="border-t border-[var(--border-default)] bg-[var(--bg-secondary)]/80 backdrop-blur-sm mt-auto relative z-10">
        <div className="max-w-[1400px] mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-[var(--neon-cyan)] animate-pulse" />
              <div className="w-1 h-1 rounded-full bg-[var(--neon-cyan)] animate-pulse" style={{ animationDelay: '0.3s' }} />
              <div className="w-1 h-1 rounded-full bg-[var(--neon-cyan)] animate-pulse" style={{ animationDelay: '0.6s' }} />
            </div>
            <span className="text-[10px] text-[var(--text-muted)] font-mono tracking-wider">
              RAG-IN-A-BOX v1.0 // KNOWLEDGE GRAPH SYSTEM
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-[var(--text-muted)] font-mono tracking-wider">
              POWERED BY LIGHTRAG
            </span>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-sm bg-[var(--neon-cyan)]/10 border border-[var(--neon-cyan)]/20" />
              <div className="w-2 h-2 rounded-sm bg-[var(--neon-green)]/10 border border-[var(--neon-green)]/20" />
              <div className="w-2 h-2 rounded-sm bg-[var(--neon-blue)]/10 border border-[var(--neon-blue)]/20" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
