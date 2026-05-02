import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts'

const PLAYER_DATA = [
  { stat: 'Vitesse',  mbappe: 95, benzema: 72 },
  { stat: 'Tir',      mbappe: 88, benzema: 90 },
  { stat: 'Passe',    mbappe: 78, benzema: 82 },
  { stat: 'Dribble',  mbappe: 92, benzema: 80 },
  { stat: 'Défense',  mbappe: 38, benzema: 35 },
  { stat: 'Physique', mbappe: 80, benzema: 75 },
]

// Football pitch heatmap — 12 rows × 8 cols, values 0→1
const HEATMAP = [
  [0.08,0.10,0.12,0.09,0.09,0.12,0.10,0.08],
  [0.10,0.14,0.18,0.14,0.14,0.18,0.14,0.10],
  [0.14,0.20,0.28,0.22,0.22,0.28,0.20,0.14],
  [0.20,0.32,0.44,0.36,0.36,0.44,0.32,0.20],
  [0.30,0.48,0.62,0.54,0.54,0.62,0.48,0.30],
  [0.40,0.58,0.76,0.68,0.68,0.76,0.58,0.40],
  [0.50,0.70,0.88,0.80,0.80,0.88,0.70,0.50],
  [0.55,0.82,0.96,0.92,0.92,0.96,0.82,0.55],
  [0.45,0.72,0.86,0.78,0.78,0.86,0.72,0.45],
  [0.32,0.52,0.65,0.55,0.55,0.65,0.52,0.32],
  [0.18,0.28,0.36,0.26,0.26,0.36,0.28,0.18],
  [0.08,0.12,0.16,0.10,0.10,0.16,0.12,0.08],
]

function heatColor(v) {
  // dark blue → azure → white
  const r = Math.floor(v * 80)
  const g = Math.floor(100 + v * 155)
  const b = Math.floor(171 + v * 84)
  return `rgba(${r},${g},${b},${0.12 + v * 0.78})`
}

function PitchHeatmap() {
  return (
    <div
      className="relative w-full rounded-xl overflow-hidden"
      style={{
        aspectRatio: '2/3',
        background: '#071510',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {/* SVG pitch lines */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 150"
        preserveAspectRatio="none"
      >
        {/* Outer boundary */}
        <rect x="4" y="4" width="92" height="142" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.9" rx="0.5" />
        {/* Center line */}
        <line x1="4" y1="75" x2="96" y2="75" stroke="rgba(255,255,255,0.15)" strokeWidth="0.7" />
        {/* Center circle */}
        <circle cx="50" cy="75" r="14" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.7" />
        {/* Center dot */}
        <circle cx="50" cy="75" r="1.2" fill="rgba(255,255,255,0.3)" />
        {/* Top penalty area */}
        <rect x="25" y="4" width="50" height="24" fill="none" stroke="rgba(255,255,255,0.13)" strokeWidth="0.7" />
        {/* Top goal area */}
        <rect x="38" y="4" width="24" height="9" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.7" />
        {/* Bottom penalty area */}
        <rect x="25" y="122" width="50" height="24" fill="none" stroke="rgba(255,255,255,0.13)" strokeWidth="0.7" />
        {/* Bottom goal area */}
        <rect x="38" y="137" width="24" height="9" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.7" />
        {/* Penalty spots */}
        <circle cx="50" cy="20" r="1" fill="rgba(255,255,255,0.22)" />
        <circle cx="50" cy="130" r="1" fill="rgba(255,255,255,0.22)" />
        {/* Corner arcs */}
        <path d="M4 10 Q8 4 12 4" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.7" />
        <path d="M88 4 Q96 4 96 10" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.7" />
        <path d="M4 140 Q4 146 10 146" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.7" />
        <path d="M90 146 Q96 146 96 140" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.7" />
      </svg>

      {/* Heat cells */}
      <div
        className="absolute"
        style={{
          inset: '2.7%',
          display: 'grid',
          gridTemplateRows: `repeat(${HEATMAP.length}, 1fr)`,
          gridTemplateColumns: `repeat(${HEATMAP[0].length}, 1fr)`,
          gap: '2px',
        }}
      >
        {HEATMAP.flat().map((v, i) => (
          <div
            key={i}
            className="rounded-sm"
            style={{ background: heatColor(v) }}
          />
        ))}
      </div>

      {/* Label */}
      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] whitespace-nowrap px-2 py-1 rounded-md"
        style={{
          fontFamily: 'Fira Code, monospace',
          color: 'rgba(255,255,255,0.35)',
          background: 'rgba(0,0,0,0.4)',
        }}
      >
        Zones de touches · Kylian Mbappé
      </div>
    </div>
  )
}

function Card({ children, delay }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl p-6 h-full"
      style={{ background: '#0F1629', border: '1px solid rgba(255,255,255,0.07)' }}
    >
      {children}
    </motion.div>
  )
}

export default function AnalyticsPreview() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px" style={{ background: '#00ABF0' }} />
            <span
              className="text-xs uppercase tracking-widest"
              style={{ fontFamily: 'Fira Code, monospace', color: '#00ABF0' }}
            >
              Analytics Preview
            </span>
          </div>
          <h2
            className="text-3xl md:text-5xl font-black leading-tight"
            style={{ color: 'white' }}
          >
            Visualisations
            <br />
            <span style={{ color: 'rgba(255,255,255,0.45)' }}>interactives</span>
          </h2>
          <p className="mt-3 text-base max-w-md" style={{ color: 'rgba(255,255,255,0.38)' }}>
            Radar plots et heatmaps générés depuis des données StatsBomb et Opta.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-5 items-start">
          {/* Radar Chart */}
          <Card delay={0.1}>
            <div className="mb-5">
              <h3 className="font-semibold text-base" style={{ color: 'white' }}>
                Comparaison joueurs
              </h3>
              <p className="text-xs mt-1" style={{ fontFamily: 'Fira Code, monospace', color: 'rgba(255,255,255,0.3)' }}>
                Mbappé vs Benzema · Saison 23/24
              </p>
            </div>
            {/* Legend */}
            <div className="flex items-center gap-5 mb-4">
              {[
                { label: 'Mbappé', color: '#00ABF0' },
                { label: 'Benzema', color: '#D4AF37' },
              ].map(({ label, color }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-4 h-0.5 rounded" style={{ background: color }} />
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>{label}</span>
                </div>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={PLAYER_DATA} cx="50%" cy="50%" outerRadius="68%">
                <PolarGrid stroke="rgba(255,255,255,0.07)" />
                <PolarAngleAxis
                  dataKey="stat"
                  tick={{
                    fill: 'rgba(255,255,255,0.42)',
                    fontSize: 11,
                    fontFamily: 'Fira Code, monospace',
                  }}
                />
                <Radar
                  dataKey="mbappe"
                  stroke="#00ABF0"
                  fill="#00ABF0"
                  fillOpacity={0.15}
                  strokeWidth={2}
                  dot={{ fill: '#00ABF0', r: 3, strokeWidth: 0 }}
                />
                <Radar
                  dataKey="benzema"
                  stroke="#D4AF37"
                  fill="#D4AF37"
                  fillOpacity={0.1}
                  strokeWidth={2}
                  dot={{ fill: '#D4AF37', r: 3, strokeWidth: 0 }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </Card>

          {/* Heatmap */}
          <Card delay={0.2}>
            <div className="mb-5">
              <h3 className="font-semibold text-base" style={{ color: 'white' }}>
                Heatmap des touches
              </h3>
              <p className="text-xs mt-1" style={{ fontFamily: 'Fira Code, monospace', color: 'rgba(255,255,255,0.3)' }}>
                Densité de présence · Champions League 23/24
              </p>
            </div>
            <PitchHeatmap />
            {/* Gradient legend */}
            <div className="mt-4 flex items-center gap-3">
              <span className="text-xs" style={{ color: 'rgba(255,255,255,0.28)' }}>Faible</span>
              <div
                className="flex-1 h-1.5 rounded-full"
                style={{
                  background: 'linear-gradient(to right, rgba(0,60,100,0.3), rgba(0,171,240,0.8), rgba(180,240,255,1))',
                }}
              />
              <span className="text-xs" style={{ color: 'rgba(255,255,255,0.28)' }}>Élevée</span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
