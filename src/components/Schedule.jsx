import { motion } from 'framer-motion'
import { MdAccessTime } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function Schedule() {
  const today = new Date().toLocaleDateString('es-PA', { weekday: 'long' })
  const todayCapitalized = today.charAt(0).toUpperCase() + today.slice(1)

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#12122A]/50 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#00F0FF]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#C800FF] mb-4">
            Disponibilidad
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl md:text-4xl font-black text-white"
          >
            <MdAccessTime className="inline mr-3 text-[#C800FF]" size={36} />
            Horario de{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00F0FF 0%, #C800FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Atención
            </span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-[#00F0FF]/15 overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          {siteConfig.schedule.map((s, i) => {
            const isToday = s.day === todayCapitalized
            const isConfirmed = !s.hours.includes('confirmar')
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className={`flex items-center justify-between px-6 py-4 border-b border-[#00F0FF]/8 last:border-0 transition-colors ${
                  isToday ? 'bg-[#00F0FF]/8' : 'hover:bg-white/3'
                }`}
              >
                <div className="flex items-center gap-3">
                  {isToday && (
                    <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
                  )}
                  <span
                    className={`font-medium ${
                      isToday ? 'text-[#00F0FF] font-bold' : 'text-white'
                    }`}
                  >
                    {s.day}
                  </span>
                  {isToday && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#00F0FF]/20 text-[#00F0FF] font-semibold">
                      Hoy
                    </span>
                  )}
                </div>
                <span
                  className={`text-sm font-medium ${
                    isConfirmed ? 'text-[#A0A0B0]' : 'text-[#A0A0B0]/50 italic text-xs'
                  }`}
                >
                  {s.hours}
                </span>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-[#A0A0B0] text-sm mt-6"
        >
          * Horario en actualización. Contáctanos por{' '}
          <a href={siteConfig.whatsappMessage} className="text-[#00F0FF] hover:underline" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>{' '}
          para confirmar disponibilidad.
        </motion.p>
      </div>
    </section>
  )
}
