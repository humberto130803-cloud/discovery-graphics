import { motion } from 'framer-motion'
import { MdWhatsapp, MdLocationOn } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200')`,
        }}
      />
      {/* Deep dark overlay */}
      <div className="absolute inset-0 bg-[#0A0A1A]/85" />

      {/* Neon gradient mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#00F0FF]/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#C800FF]/10 blur-[120px]" />
        <div className="absolute top-[40%] left-[30%] w-[30vw] h-[30vw] rounded-full bg-[#C800FF]/5 blur-[100px]" />
      </div>

      {/* Grid lines overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,240,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/5 text-[#00F0FF] text-xs font-semibold tracking-widest uppercase"
        >
          <MdLocationOn size={14} />
          Brisas del Golf, San Miguelito · Panamá
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-none mb-6"
        >
          <span className="block text-white">DISCOVERY</span>
          <span
            className="block"
            style={{
              background: 'linear-gradient(135deg, #00F0FF 0%, #C800FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            GRAPHICS
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl text-[#A0A0B0] mb-4 max-w-2xl mx-auto leading-relaxed"
        >
          Tu solución creativa en San Miguelito
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-base text-[#A0A0B0]/80 mb-10 max-w-xl mx-auto"
        >
          Material escolar · Impresiones · Servicios gráficos · Papelería
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 rounded-full font-bold text-[#0A0A1A] bg-gradient-to-r from-[#00F0FF] to-[#C800FF] shadow-xl shadow-[#00F0FF]/30 hover:shadow-[#00F0FF]/50 hover:scale-105 transition-all duration-300"
          >
            <MdWhatsapp size={22} />
            Contáctanos por WhatsApp
          </a>
          <a
            href="#servicios"
            className="px-8 py-4 rounded-full font-semibold text-white border border-[#00F0FF]/30 hover:border-[#00F0FF] hover:text-[#00F0FF] hover:bg-[#00F0FF]/5 transition-all duration-300"
          >
            Ver servicios
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-px h-16 bg-gradient-to-b from-[#00F0FF]/50 to-transparent mx-auto" />
        </motion.div>
      </div>
    </section>
  )
}
