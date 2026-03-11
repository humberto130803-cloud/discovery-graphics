import { motion } from 'framer-motion'
import {
  MdSchool, MdPrint, MdDesignServices, MdWork, MdBrush, MdMenuBook,
} from 'react-icons/md'
import siteConfig from '../siteConfig'

const iconMap = {
  MdSchool, MdPrint, MdDesignServices, MdWork, MdBrush, MdMenuBook,
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 overflow-hidden"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0D0D20]" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00F0FF]/5 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#C800FF]/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Background image subtle overlay */}
      <div
        className="absolute inset-0 opacity-5 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1588072432836-e10032774350?w=800')` }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold tracking-widest uppercase text-[#C800FF] mb-4"
          >
            Lo que ofrecemos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl md:text-5xl font-black text-white mb-4 leading-tight"
          >
            Nuestros{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00F0FF 0%, #C800FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Servicios
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#A0A0B0] max-w-xl mx-auto"
          >
            Calidad, variedad y buen precio en un solo lugar.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative rounded-2xl p-6 border transition-all duration-300 cursor-default"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  borderColor: `${s.color}30`,
                }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ boxShadow: `inset 0 0 30px ${s.color}15` }}
                />

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 border"
                  style={{
                    background: `${s.color}15`,
                    borderColor: `${s.color}30`,
                  }}
                >
                  {Icon && <Icon size={24} style={{ color: s.color }} />}
                </div>

                <h3 className="font-heading font-bold text-white text-base mb-2 tracking-wide">
                  {s.title}
                </h3>
                <p className="text-[#A0A0B0] text-sm leading-relaxed">{s.description}</p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `linear-gradient(90deg, transparent, ${s.color}, transparent)` }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
