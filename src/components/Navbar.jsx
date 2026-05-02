import { motion } from 'framer-motion'
import { BarChart2, Menu, X } from 'lucide-react'
import { useState } from 'react'

const NAV_LINKS = ['Articles', 'Données', 'Méthodes', 'À propos']

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: 'rgba(10,14,26,0.82)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(0,171,240,0.1)', border: '1px solid rgba(0,171,240,0.2)' }}
            >
              <BarChart2 size={16} color="#00ABF0" />
            </div>
            <span className="font-black text-lg" style={{ fontFamily: 'Fira Code, monospace', color: 'white' }}>
              OM<span style={{ color: '#00ABF0' }}>Analytics</span>
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(item => (
              <a
                key={item}
                href="#"
                className="text-sm font-medium cursor-pointer transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.45)' }}
                onMouseEnter={e => e.target.style.color = 'white'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 24px rgba(0,171,240,0.4)' }}
              whileTap={{ scale: 0.96 }}
              className="hidden md:block px-5 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
              style={{ background: '#00ABF0' }}
            >
              Newsletter
            </motion.button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden cursor-pointer p-1"
              style={{ color: 'rgba(255,255,255,0.6)' }}
              aria-label="Menu"
            >
              {menuOpen ? <X size={20} color="white" /> : <Menu size={20} color="rgba(255,255,255,0.6)" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-[65px] left-0 right-0 z-40 md:hidden"
          style={{ background: 'rgba(10,14,26,0.97)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          <nav className="flex flex-col px-6 py-5 gap-4">
            {NAV_LINKS.map(item => (
              <a key={item} href="#" className="text-sm font-medium cursor-pointer" style={{ color: 'rgba(255,255,255,0.65)' }}>
                {item}
              </a>
            ))}
            <button
              className="mt-2 px-5 py-3 rounded-xl text-sm font-semibold text-white text-left cursor-pointer"
              style={{ background: '#00ABF0' }}
            >
              Newsletter
            </button>
          </nav>
        </motion.div>
      )}
    </>
  )
}
