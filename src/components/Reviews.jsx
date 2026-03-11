import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdStar, MdArrowBack, MdArrowForward, MdFormatQuote } from 'react-icons/md'
import siteConfig from '../siteConfig'

function Stars({ n }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <MdStar key={i} size={16} style={{ color: i < n ? '#FFD700' : '#333' }} />
      ))}
    </div>
  )
}

export default function Reviews() {
  const [idx, setIdx] = useState(0)
  const total = siteConfig.reviews.length
  const prev = () => setIdx((i) => (i - 1 + total) % total)
  const next = () => setIdx((i) => (i + 1) % total)

  return (
    <section id="resenas" className="relative py-24 bg-[#0D0D20] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-[#00F0FF]/30 to-transparent" />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C800FF]/6 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00F0FF] mb-4">
            Testimonios
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl md:text-4xl font-black text-white"
          >
            Lo que dicen{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00F0FF 0%, #C800FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              nuestros clientes
            </span>
          </motion.h2>

          {/* Rating summary */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <Stars n={Math.round(siteConfig.rating)} />
            <span className="font-heading font-bold text-[#FFD700]">{siteConfig.rating}</span>
            <span className="text-[#A0A0B0] text-sm">en Google</span>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-2xl p-8 md:p-10 border border-[#00F0FF]/15 mx-auto"
              style={{
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                boxShadow: '0 0 40px rgba(0,240,255,0.05)',
              }}
            >
              {/* Quote icon */}
              <MdFormatQuote size={48} className="text-[#00F0FF]/20 absolute top-6 left-6" />

              <div className="relative z-10">
                <Stars n={siteConfig.reviews[idx].rating} />
                <p className="text-white text-lg leading-relaxed mt-4 mb-6 italic">
                  "{siteConfig.reviews[idx].text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">{siteConfig.reviews[idx].name}</div>
                    <div className="text-[#A0A0B0] text-xs mt-0.5">{siteConfig.reviews[idx].date}</div>
                  </div>
                  <div className="text-xs text-[#A0A0B0] border border-[#00F0FF]/20 px-3 py-1 rounded-full">
                    Google Maps
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF] hover:bg-[#00F0FF]/10 transition-colors"
            >
              <MdArrowBack size={18} />
            </button>
            {siteConfig.reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === idx ? 'bg-[#00F0FF] w-6' : 'bg-[#A0A0B0]/30'
                }`}
              />
            ))}
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF] hover:bg-[#00F0FF]/10 transition-colors"
            >
              <MdArrowForward size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
