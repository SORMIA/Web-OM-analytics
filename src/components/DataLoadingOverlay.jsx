import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const STEPS = [
  'Connexion à la base StatsBomb...',
  'Chargement des modèles xG...',
  'Analyse des heatmaps...',
  'Calibration des radars...',
]

export default function DataLoadingOverlay({ onComplete }) {
  const [step, setStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setStep(prev => Math.min(prev + 1, STEPS.length - 1))
    }, 420)

    let prog = 0
    const progressTimer = setInterval(() => {
      prog += 1.8
      setProgress(Math.min(prog, 100))
      if (prog >= 100) {
        clearInterval(progressTimer)
        setTimeout(() => {
          setVisible(false)
          setTimeout(onComplete, 500)
        }, 280)
      }
    }, 30)

    return () => { clearInterval(stepTimer); clearInterval(progressTimer) }
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ background: '#0A0E1A' }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="mb-12 text-center"
          >
            <div className="text-4xl font-black mb-2" style={{ fontFamily: 'Fira Code, monospace' }}>
              OM<span style={{ color: '#00ABF0' }}>Analytics</span>
            </div>
            <div className="text-xs uppercase tracking-[0.35em]" style={{ color: 'rgba(255,255,255,0.25)' }}>
              Football Data Science
            </div>
          </motion.div>

          {/* Terminal window */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="w-80 rounded-xl overflow-hidden"
            style={{ background: '#0F1629', border: '1px solid rgba(255,255,255,0.09)' }}
          >
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3" style={{ background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,95,86,0.6)' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,189,46,0.6)' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(39,201,63,0.6)' }} />
              <span className="ml-2 text-xs" style={{ fontFamily: 'Fira Code, monospace', color: 'rgba(255,255,255,0.25)' }}>
                analytics.init()
              </span>
            </div>

            {/* Steps */}
            <div className="p-5 space-y-2.5 min-h-[130px]">
              {STEPS.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: i <= step ? 1 : 0.12, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-2 text-xs"
                  style={{ fontFamily: 'Fira Code, monospace' }}
                >
                  <span style={{ color: 'rgba(255,255,255,0.25)' }}>{'>'}</span>
                  <span style={{ color: i <= step ? '#00ABF0' : 'rgba(255,255,255,0.2)' }}>{s}</span>
                  {i < step && (
                    <span className="ml-auto text-xs" style={{ color: '#4ade80' }}>✓</span>
                  )}
                  {i === step && (
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ repeat: Infinity, duration: 0.9 }}
                      className="ml-1"
                      style={{ color: '#00ABF0' }}
                    >_</motion.span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 w-80"
          >
            <div className="flex justify-between mb-2 text-xs" style={{ fontFamily: 'Fira Code, monospace', color: 'rgba(255,255,255,0.25)' }}>
              <span>Initialisation</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <motion.div
                className="h-full rounded-full"
                style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #00ABF0, #64d8ff)' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
