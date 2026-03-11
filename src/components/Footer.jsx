import { MdLocationOn, MdPhone, MdWhatsapp } from 'react-icons/md'
import siteConfig from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="relative bg-[#07071A] border-t border-[#00F0FF]/10 pt-16 pb-8 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-[#C800FF]/30 to-transparent" />
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#C800FF]/4 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="font-heading font-black text-xl mb-3">
              <span className="text-white">DISCOVERY </span>
              <span className="text-[#00F0FF]">GRAPHICS</span>
            </div>
            <p className="text-[#A0A0B0] text-sm leading-relaxed mb-4">
              Tu tienda local de confianza en Brisas del Golf, San Miguelito. Material escolar,
              papelería y servicios gráficos de calidad.
            </p>
            <a
              href={siteConfig.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/20 text-[#00F0FF] text-sm font-semibold hover:bg-[#00F0FF]/20 transition-colors"
            >
              <MdWhatsapp size={18} />
              Contáctanos
            </a>
          </div>

          {/* Nav */}
          <div>
            <div className="font-heading font-bold text-white text-sm tracking-wider mb-4 uppercase">
              Navegación
            </div>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[#A0A0B0] hover:text-[#00F0FF] text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-heading font-bold text-white text-sm tracking-wider mb-4 uppercase">
              Contacto
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-[#A0A0B0] text-sm">
                <MdLocationOn size={18} className="text-[#C800FF] mt-0.5 shrink-0" />
                {siteConfig.address}
              </li>
              <li className="flex items-center gap-3 text-[#A0A0B0] text-sm">
                <MdPhone size={18} className="text-[#00F0FF] shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-white transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-[#A0A0B0] text-sm">
                <MdWhatsapp size={18} className="text-[#00F0FF] shrink-0" />
                <a href={siteConfig.whatsappMessage} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  +507 392-3160
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-[#00F0FF]/8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A0A0B0]">
          <span>© {new Date().getFullYear()} Discovery Graphics · Todos los derechos reservados</span>
          <span>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C800FF] hover:text-[#E070FF] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
