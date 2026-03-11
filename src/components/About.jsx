import { motion } from 'framer-motion'
import { MdCheckCircle } from 'react-icons/md'

const highlights = [
  'Amplio surtido de materiales escolares y de oficina',
  'Servicios de impresión rápida a color y en B&N',
  'Diseño gráfico personalizado para tu negocio',
  'Atención amable orientada a familias y estudiantes',
  'Ubicados en el corazón de Brisas del Golf',
]

export default function About() {
  return (
    <section id="nosotros" className="relative py-24 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#C800FF]/8 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/store.jpg"
                alt="Discovery Graphics — Tienda en Brisas del Golf"
                className="w-full h-80 md:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A1A]/60 via-transparent to-transparent" />
              {/* Neon frame */}
              <div className="absolute inset-0 rounded-2xl border border-[#00F0FF]/20" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-[#12122A] border border-[#00F0FF]/30 rounded-2xl px-5 py-4 shadow-xl shadow-[#00F0FF]/10">
              <div className="font-heading text-3xl font-black text-[#00F0FF]">4.5</div>
              <div className="text-xs text-[#A0A0B0] mt-0.5">⭐ en Google Maps</div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00F0FF] mb-4">
              Quiénes Somos
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-black text-white leading-tight mb-6">
              Todo lo que necesitas para{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #00F0FF 0%, #C800FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                estudiar y crear
              </span>
            </h2>
            <p className="text-[#A0A0B0] text-base leading-relaxed mb-8">
              Discovery Graphics es tu tienda local de confianza en Brisas del Golf, San Miguelito.
              Combinamos un amplio catálogo de materiales escolares con servicios gráficos e impresión
              de calidad para atender a estudiantes, padres de familia y pequeñas empresas del sector.
            </p>
            <ul className="space-y-3 mb-8">
              {highlights.map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3 text-[#A0A0B0]"
                >
                  <MdCheckCircle size={20} className="text-[#00F0FF] mt-0.5 shrink-0" />
                  <span>{h}</span>
                </motion.li>
              ))}
            </ul>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold border border-[#C800FF]/40 text-[#C800FF] hover:bg-[#C800FF]/10 transition-colors"
            >
              Ver todos los servicios →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
