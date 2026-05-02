import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const TOOLS = [
  {
    name: 'Python',
    desc: 'Traitement des données',
    color: '#4B8BBE',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" width="22" height="22">
        <path d="M15.885 2C11.34 2 11.6 4.02 11.6 4.02v2.08h4.38v.62H8.54S6 6.45 6 11.04c0 4.6 2.54 4.44 2.54 4.44h1.52v-2.14s-.08-2.54 2.5-2.54h4.3s2.42.04 2.42-2.34V4.36S19.67 2 15.885 2zm-2.38 1.36c.44 0 .8.36.8.8s-.36.8-.8.8-.8-.36-.8-.8.36-.8.8-.8z" fill="#4B8BBE"/>
        <path d="M16.115 30c4.545 0 4.285-2.02 4.285-2.02v-2.08h-4.38v-.62h7.44S26 25.55 26 20.96c0-4.6-2.54-4.44-2.54-4.44h-1.52v2.14s.08 2.54-2.5 2.54h-4.3s-2.42-.04-2.42 2.34v3.1S12.33 30 16.115 30zm2.38-1.36c-.44 0-.8-.36-.8-.8s.36-.8.8-.8.8.36.8.8-.36.8-.8.8z" fill="#FFD43B"/>
      </svg>
    ),
  },
  {
    name: 'Pandas',
    desc: 'Data manipulation',
    color: '#150458',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="22" height="22">
        <rect x="10" y="4" width="4" height="10" rx="2" fill="#130754"/>
        <rect x="10" y="18" width="4" height="10" rx="2" fill="#130754"/>
        <rect x="18" y="4" width="4" height="10" rx="2" fill="#e70488"/>
        <rect x="18" y="18" width="4" height="10" rx="2" fill="#e70488"/>
        <rect x="10" y="12" width="12" height="8" rx="0" fill="#130754" opacity="0.4"/>
      </svg>
    ),
  },
  {
    name: 'React',
    desc: 'Interface dynamique',
    color: '#00ABF0',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="22" height="22">
        <circle cx="16" cy="16" r="2.5" fill="#61DAFB"/>
        <ellipse cx="16" cy="16" rx="12" ry="5" stroke="#61DAFB" strokeWidth="1.5" fill="none"/>
        <ellipse cx="16" cy="16" rx="12" ry="5" stroke="#61DAFB" strokeWidth="1.5" fill="none" transform="rotate(60 16 16)"/>
        <ellipse cx="16" cy="16" rx="12" ry="5" stroke="#61DAFB" strokeWidth="1.5" fill="none" transform="rotate(120 16 16)"/>
      </svg>
    ),
  },
  {
    name: 'Framer Motion',
    desc: 'Animations fluides',
    color: '#BB4BFF',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="22" height="22">
        <path d="M8 6h16l-8 10H8V6z" fill="#BB4BFF"/>
        <path d="M8 16h8l-8 10V16z" fill="#BB4BFF" opacity="0.7"/>
        <path d="M16 16l8-10v10h-8z" fill="#BB4BFF" opacity="0.45"/>
      </svg>
    ),
  },
  {
    name: 'StatsBomb',
    desc: 'Source des données',
    color: '#10B981',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="22" height="22">
        <circle cx="16" cy="16" r="11" stroke="#10B981" strokeWidth="1.5"/>
        <path d="M10 16l4 4 8-8" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Claude AI',
    desc: 'Analyse & insights',
    color: '#D4AF37',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="22" height="22">
        <path d="M16 4L4 10l12 6 12-6L16 4z" stroke="#D4AF37" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
        <path d="M4 16l12 6 12-6" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M4 22l12 6 12-6" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.5"/>
      </svg>
    ),
  },
]

export default function TechStack() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px" style={{ background: 'rgba(255,255,255,0.12)' }} />
            <span
              className="text-xs uppercase tracking-widest"
              style={{ fontFamily: 'Fira Code, monospace', color: 'rgba(255,255,255,0.3)' }}
            >
              Stack technique
            </span>
            <div className="w-12 h-px" style={{ background: 'rgba(255,255,255,0.12)' }} />
          </div>
          <h2 className="text-2xl md:text-3xl font-black" style={{ color: 'white' }}>
            Les outils du pipeline
          </h2>
          <p className="mt-3 text-sm max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.32)' }}>
            De la collecte à la visualisation — une chaîne complète optimisée pour le football data.
          </p>
        </motion.div>

        {/* Tools grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {TOOLS.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center gap-3 p-5 rounded-xl cursor-pointer"
              style={{
                background: '#0F1629',
                border: '1px solid rgba(255,255,255,0.07)',
                transition: 'border-color 0.2s ease, transform 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${tool.color}35`
                e.currentTarget.style.boxShadow = `0 0 24px ${tool.color}12`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: `${tool.color}14` }}
              >
                {tool.icon}
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold" style={{ color: 'white' }}>{tool.name}</div>
                <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.28)' }}>{tool.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
