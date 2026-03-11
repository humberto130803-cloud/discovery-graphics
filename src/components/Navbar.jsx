import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdMenu, MdClose } from 'react-icons/md'
import siteConfig from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-xl bg-[#0A0A1A]/90 border-b border-[#00F0FF]/10 shadow-lg shadow-[#00F0FF]/5' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo wordmark */}
          <a href="#inicio" className="flex items-center gap-2 group">
            <div className="relative">
              <span className="font-heading text-lg md:text-xl font-bold tracking-wider text-white group-hover:text-[#00F0FF] transition-colors">
                DISCOVERY
              </span>
              <span className="font-heading text-lg md:text-xl font-bold tracking-wider text-[#00F0FF]">
                {' '}GRAPHICS
              </span>
              <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-[#00F0FF] to-[#C800FF] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative text-sm font-medium text-[#A0A0B0] hover:text-white transition-colors group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-full h-px bg-[#00F0FF] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </a>
            ))}
            <a
              href={siteConfig.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-[#00F0FF] to-[#C800FF] text-[#0A0A1A] hover:opacity-90 transition-opacity shadow-lg shadow-[#00F0FF]/30"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white hover:text-[#00F0FF] transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
          >
            {open ? <MdClose size={28} /> : <MdMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden backdrop-blur-xl bg-[#0A0A1A]/95 border-t border-[#00F0FF]/10"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-[#A0A0B0] hover:text-[#00F0FF] font-medium text-base transition-colors py-1"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <a
                href={siteConfig.whatsappMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-center px-4 py-3 rounded-full font-semibold bg-gradient-to-r from-[#00F0FF] to-[#C800FF] text-[#0A0A1A]"
              >
                Contáctanos por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
