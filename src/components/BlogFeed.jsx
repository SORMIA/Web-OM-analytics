import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight, Clock } from 'lucide-react'

const ARTICLES = [
  {
    tag: 'xG Models',
    title: 'Expected Goals : au-delà du simple comptage',
    excerpt:
      'Comment les modèles xG de seconde génération intègrent la pression défensive et l\'angle de tir pour une prédiction plus fine.',
    date: '28 Avr 2025',
    readTime: '8 min',
    accent: '#00ABF0',
    bgFrom: 'rgba(0,26,46,1)',
    bgTo: 'rgba(0,58,92,1)',
  },
  {
    tag: 'Pressing & Heatmaps',
    title: 'Cartographier l\'intensité du pressing avec Python',
    excerpt:
      'De Voronoi à la densité de noyau : trois méthodes pour visualiser les zones de haute pression et leur impact sur la récupération.',
    date: '14 Avr 2025',
    readTime: '12 min',
    accent: '#D4AF37',
    bgFrom: 'rgba(26,20,0,1)',
    bgTo: 'rgba(42,32,0,1)',
  },
  {
    tag: 'Player Profiling',
    title: 'Radars multi-dimensionnels : profiler un milieu de terrain',
    excerpt:
      'Construction d\'un système de scoring composite à 14 dimensions pour comparer les profils de milieux défensifs en top 5 européen.',
    date: '02 Avr 2025',
    readTime: '10 min',
    accent: '#9B6FFF',
    bgFrom: 'rgba(21,10,46,1)',
    bgTo: 'rgba(30,15,69,1)',
  },
]

function ArticleCard({ article, index }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.11, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="rounded-2xl overflow-hidden cursor-pointer group"
      style={{
        background: '#0F1629',
        border: '1px solid rgba(255,255,255,0.07)',
        transition: 'box-shadow 0.28s ease, transform 0.28s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = `0 24px 64px rgba(0,0,0,0.45), 0 0 32px ${article.accent}18`
        e.currentTarget.style.borderColor = `${article.accent}28`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
      }}
    >
      {/* Card header */}
      <div
        className="relative h-40 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${article.bgFrom}, ${article.bgTo})`,
        }}
      >
        {/* Glow overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 50% 110%, ${article.accent}35 0%, transparent 65%)`,
          }}
        />
        {/* Grid micro-pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(${article.accent}30 1px, transparent 1px), linear-gradient(90deg, ${article.accent}30 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
        {/* Tag */}
        <div className="absolute top-4 left-4">
          <span
            className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider"
            style={{
              fontFamily: 'Fira Code, monospace',
              background: `${article.accent}1a`,
              border: `1px solid ${article.accent}40`,
              color: article.accent,
            }}
          >
            {article.tag}
          </span>
        </div>
        {/* Arrow on hover */}
        <div
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ background: `${article.accent}1a`, border: `1px solid ${article.accent}40` }}
        >
          <ArrowUpRight size={14} color={article.accent} />
        </div>
      </div>

      {/* Card body */}
      <div className="p-6">
        <h3
          className="font-bold text-base leading-snug mb-3 transition-colors duration-200"
          style={{ color: 'white' }}
          onMouseEnter={e => e.target.style.color = article.accent}
          onMouseLeave={e => e.target.style.color = 'white'}
        >
          {article.title}
        </h3>
        <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.38)' }}>
          {article.excerpt}
        </p>
        <div className="flex items-center gap-4 text-xs" style={{ fontFamily: 'Fira Code, monospace', color: 'rgba(255,255,255,0.22)' }}>
          <span>{article.date}</span>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {article.readTime}
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export default function BlogFeed() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 md:py-32 px-6" style={{ background: 'rgba(0,0,0,0.18)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px" style={{ background: '#D4AF37' }} />
              <span
                className="text-xs uppercase tracking-widest"
                style={{ fontFamily: 'Fira Code, monospace', color: '#D4AF37' }}
              >
                Derniers articles
              </span>
            </div>
            <h2
              className="text-3xl md:text-5xl font-black leading-tight"
              style={{ color: 'white' }}
            >
              Deep-dive
              <br />
              <span style={{ color: 'rgba(255,255,255,0.38)' }}>analytique</span>
            </h2>
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 text-sm font-medium cursor-pointer transition-colors duration-200"
            style={{ color: 'rgba(255,255,255,0.4)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'white'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
          >
            Tous les articles
            <ArrowUpRight size={16} />
          </motion.button>
        </motion.div>

        {/* Articles grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {ARTICLES.map((a, i) => (
            <ArticleCard key={i} article={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
