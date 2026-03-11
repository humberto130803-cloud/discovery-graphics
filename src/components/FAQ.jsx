import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdAdd, MdRemove } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#C800FF]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#C800FF] mb-4">
            Preguntas Frecuentes
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl md:text-4xl font-black text-white"
          >
            ¿Tienes{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00F0FF 0%, #C800FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              preguntas?
            </span>
          </motion.h2>
        </div>

        <div className="space-y-3">
          {siteConfig.faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="rounded-xl border overflow-hidden transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                borderColor: open === i ? 'rgba(0,240,255,0.3)' : 'rgba(0,240,255,0.1)',
              }}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`font-semibold text-sm md:text-base ${open === i ? 'text-[#00F0FF]' : 'text-white'}`}>
                  {faq.q}
                </span>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors"
                  style={{
                    background: open === i ? 'rgba(0,240,255,0.2)' : 'rgba(255,255,255,0.08)',
                    color: open === i ? '#00F0FF' : '#A0A0B0',
                  }}
                >
                  {open === i ? <MdRemove size={18} /> : <MdAdd size={18} />}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-[#A0A0B0] text-sm leading-relaxed border-t border-[#00F0FF]/10 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
