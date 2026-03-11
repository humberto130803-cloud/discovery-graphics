import { motion } from 'framer-motion'
import { MdCampaign, MdWhatsapp } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function Promo() {
  return (
    <section className="relative py-20 overflow-hidden" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* BG image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=800')` }}
      />
      <div className="absolute inset-0 bg-[#0A0A1A]/88" />
      {/* Neon glows */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/10 via-transparent to-[#C800FF]/10 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full border border-[#FFD700]/40 bg-[#FFD700]/10 text-[#FFD700] text-sm font-bold"
        >
          <MdCampaign size={18} />
          ¡Temporada Escolar!
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-3xl md:text-5xl font-black text-white mb-4 leading-tight"
        >
          Regresa a clases con{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #00F0FF 0%, #C800FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            todo lo que necesitas
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="text-[#A0A0B0] text-lg mb-8 max-w-2xl mx-auto"
        >
          En Discovery Graphics encontrarás todos tus útiles escolares, papelería y servicios de
          impresión con los mejores precios de San Miguelito. ¡Visítanos o consúltanos por WhatsApp!
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          href={siteConfig.whatsappMessage}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-[#0A0A1A] bg-gradient-to-r from-[#00F0FF] to-[#C800FF] shadow-xl shadow-[#00F0FF]/30 hover:scale-105 hover:shadow-[#00F0FF]/50 transition-all duration-300 text-lg"
        >
          <MdWhatsapp size={24} />
          Consultar disponibilidad
        </motion.a>
      </div>
    </section>
  )
}
