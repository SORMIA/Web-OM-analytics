import { BarChart2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} className="py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-3">
          <BarChart2 size={16} color="#00ABF0" />
          <span className="font-black text-sm" style={{ fontFamily: 'Fira Code, monospace', color: 'white' }}>
            OM<span style={{ color: '#00ABF0' }}>Analytics</span>
          </span>
        </div>
        <p className="text-xs" style={{ fontFamily: 'Fira Code, monospace', color: 'rgba(255,255,255,0.18)' }}>
          © 2025 · Football Data Science · Built with React + Framer Motion
        </p>
        <div className="flex items-center gap-6">
          {['GitHub', 'Twitter', 'Kaggle'].map(l => (
            <a
              key={l}
              href="#"
              className="text-xs cursor-pointer transition-colors duration-200"
              style={{ color: 'rgba(255,255,255,0.22)' }}
              onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.65)'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.22)'}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
