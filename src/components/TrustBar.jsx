import { motion } from 'framer-motion'
import { MdStar, MdVerified, MdLocalShipping, MdSupportAgent } from 'react-icons/md'

const stats = [
  { icon: MdStar, value: '4.5★', label: 'Calificación Google', color: '#FFD700' },
  { icon: MdVerified, value: 'Local', label: 'Tienda de confianza', color: '#00F0FF' },
  { icon: MdLocalShipping, value: 'Rápido', label: 'Impresiones al instante', color: '#C800FF' },
  { icon: MdSupportAgent, value: 'Siempre', label: 'Atención personalizada', color: '#00F0FF' },
]

export default function TrustBar() {
  return (
    <section className="relative py-6 bg-[#12122A] border-y border-[#00F0FF]/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#00F0FF]/3 via-transparent to-[#C800FF]/3" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-center gap-3 justify-center py-2"
            >
              <s.icon size={28} style={{ color: s.color }} />
              <div>
                <div className="font-heading font-bold text-sm text-white">{s.value}</div>
                <div className="text-xs text-[#A0A0B0]">{s.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
