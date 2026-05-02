import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const STATS = [
  { label: 'Matchs analysés', value: 2847, suffix: '+' },
  { label: 'Joueurs profilés', value: 534, suffix: '' },
  { label: 'Précision xG', value: 94, suffix: '%' },
  { label: 'Modèles actifs', value: 12, suffix: '' },
]

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef()
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true
          let startTime = null
          const duration = 1800
          const step = ts => {
            if (!startTime) startTime = ts
            const p = Math.min((ts - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - p, 3)
            setCount(Math.floor(eased * target))
            if (p < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {count.toLocaleString('fr-FR')}{suffix}
    </span>
  )
}

const titleWords = [
  { text: 'Football', color: 'white' },
  { text: 'Analytics', color: '#00ABF0' },
  { text: 'Avancée', color: 'white' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '450px',
          background: 'radial-gradient(ellipse, rgba(0,171,240,0.1) 0%, transparent 68%)',
          filter: 'blur(48px)',
        }}
      />
      {/* Secondary glow bottom-right */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '15%',
          right: '10%',
          width: '320px',
          height: '240px',
          background: 'radial-gradient(ellipse, rgba(212,175,55,0.07) 0%, transparent 70%)',
          filter: 'blur(36px)',
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-10"
          style={{
            fontFamily: 'Fira Code, monospace',
            background: 'rgba(0,171,240,0.09)',
            border: '1px solid rgba(0,171,240,0.22)',
            color: '#00ABF0',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#00ABF0', boxShadow: '0 0 6px #00ABF0', animation: 'pulse 2s ease-in-out infinite' }}
          />
          Saison 2024-25 · Données en temps réel
        </motion.div>

        {/* Title — staggered word reveal */}
        <div className="mb-7">
          {titleWords.map((w, i) => (
            <motion.div
              key={w.text}
              initial={{ opacity: 0, y: 44 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.18 + i * 0.13, ease: [0.22, 1, 0.36, 1] }}
              className="block font-black leading-none"
              style={{
                fontSize: 'clamp(48px, 9vw, 100px)',
                color: w.color,
                letterSpacing: '-0.03em',
              }}
            >
              {w.text}
            </motion.div>
          ))}
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.65 }}
          className="text-lg md:text-xl leading-relaxed mx-auto mb-11"
          style={{ color: 'rgba(255,255,255,0.45)', maxWidth: '540px' }}
        >
          Des données brutes aux insights stratégiques — radars, heatmaps et modèles prédictifs
          pour décrypter le jeu moderne.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.82 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 48px rgba(0,171,240,0.55)' }}
            whileTap={{ scale: 0.96 }}
            className="btn-shimmer flex items-center gap-2.5 px-8 py-4 rounded-xl text-base font-semibold text-white cursor-pointer"
            style={{ boxShadow: '0 0 28px rgba(0,171,240,0.35)' }}
          >
            Explorer les données
            <ArrowRight size={18} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03, borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-medium cursor-pointer transition-colors duration-200"
            style={{
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.55)',
              background: 'transparent',
            }}
          >
            Voir les méthodes
          </motion.button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10"
        >
          {STATS.map((s, i) => (
            <div key={i} className="text-center">
              <div
                className="text-3xl md:text-4xl font-black"
                style={{ fontFamily: 'Fira Code, monospace', color: 'white' }}
              >
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-xs mt-1.5" style={{ color: 'rgba(255,255,255,0.3)' }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1.5 cursor-pointer"
          style={{ color: 'rgba(255,255,255,0.2)' }}
        >
          <span className="text-[10px] uppercase tracking-widest" style={{ fontFamily: 'Fira Code, monospace' }}>
            Scroll
          </span>
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
