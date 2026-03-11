import { motion } from 'framer-motion'
import { MdWhatsapp } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={siteConfig.whatsappMessage}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
      style={{
        background: 'linear-gradient(135deg, #00F0FF 0%, #C800FF 100%)',
        boxShadow: '0 0 30px rgba(0,240,255,0.5)',
      }}
      aria-label="Contactar por WhatsApp"
    >
      {/* Pulse ring */}
      <motion.div
        animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute inset-0 rounded-full"
        style={{ background: 'rgba(0,240,255,0.3)' }}
      />
      <MdWhatsapp size={28} className="text-[#0A0A1A] relative z-10" />
    </motion.a>
  )
}
