import { motion } from 'framer-motion'
import { MdWhatsapp, MdLocationOn } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800')` }}
      />
      <div className="absolute inset-0 bg-[#0A0A1A]/90" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/8 via-transparent to-[#C800FF]/8 pointer-events-none" />

      {/* Animated rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        {[1, 2, 3].map((r) => (
          <motion.div
            key={r}
            animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0, 0.15] }}
            transition={{ duration: 4, delay: r * 1.2, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00F0FF]/30"
            style={{ width: r * 200, height: r * 200 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-heading text-3xl md:text-5xl font-black text-white mb-4 leading-tight"
        >
          ¿Listo para{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #00F0FF 0%, #C800FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            crear algo increíble?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[#A0A0B0] text-lg mb-10 max-w-xl mx-auto"
        >
          Visítanos en Brisas del Golf o escríbenos por WhatsApp. Estamos listos para ayudarte
          con todo lo que necesitas para estudiar, trabajar o imprimir.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 rounded-full font-bold text-[#0A0A1A] bg-gradient-to-r from-[#00F0FF] to-[#C800FF] shadow-2xl shadow-[#00F0FF]/30 hover:scale-105 hover:shadow-[#00F0FF]/50 transition-all duration-300 text-base w-full sm:w-auto justify-center"
          >
            <MdWhatsapp size={22} />
            Escríbenos por WhatsApp
          </a>
          <a
            href={siteConfig.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-white border border-[#C800FF]/40 hover:bg-[#C800FF]/10 hover:border-[#C800FF] transition-all duration-300 text-base w-full sm:w-auto justify-center"
          >
            <MdLocationOn size={22} />
            Cómo llegar
          </a>
        </motion.div>
      </div>
    </section>
  )
}
