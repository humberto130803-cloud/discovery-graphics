import { motion } from 'framer-motion'
import { MdLocationOn, MdPhone, MdWhatsapp, MdOpenInNew } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="relative py-24 bg-[#0D0D20] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C800FF]/30 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00F0FF]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00F0FF] mb-4">
            Encuéntranos
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl md:text-4xl font-black text-white"
          >
            Visítanos o{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00F0FF 0%, #C800FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              escríbenos
            </span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Map iframe */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl overflow-hidden border border-[#00F0FF]/15"
            style={{ height: 360 }}
          >
            <iframe
              title="Ubicación Discovery Graphics"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15723.4!2d-79.5!3d9.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca834b0c3c59b%3A0x2a3e3c9a7b9b7b0!2sBrisas%20del%20Golf%2C%20San%20Miguelito%2C%20Panam%C3%A1!5e0!3m2!1ses!2spa!4v1700000000000!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.7)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-4"
          >
            {[
              {
                icon: MdLocationOn,
                title: 'Dirección',
                value: siteConfig.address,
                href: siteConfig.googleMaps,
                color: '#00F0FF',
                label: 'Ver en Google Maps',
              },
              {
                icon: MdPhone,
                title: 'Teléfono',
                value: siteConfig.phone,
                href: `tel:${siteConfig.phone.replace('-', '')}`,
                color: '#C800FF',
                label: 'Llamar ahora',
              },
              {
                icon: MdWhatsapp,
                title: 'WhatsApp',
                value: '+507 392-3160',
                href: siteConfig.whatsappMessage,
                color: '#00F0FF',
                label: 'Enviar mensaje',
              },
            ].map((c, i) => (
              <motion.a
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  borderColor: `${c.color}25`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${c.color}15`, border: `1px solid ${c.color}30` }}
                >
                  <c.icon size={24} style={{ color: c.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[#A0A0B0] text-xs font-medium mb-0.5">{c.title}</div>
                  <div className="text-white font-semibold truncate">{c.value}</div>
                </div>
                <MdOpenInNew size={16} className="text-[#A0A0B0] group-hover:text-white transition-colors shrink-0" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
