// components/ModernCTA.tsx
'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MessageCircle } from 'lucide-react'

export default function ModernCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="flex flex-col sm:flex-row gap-3 justify-center items-stretch w-full max-w-2xl mx-auto"
    >
      <motion.a
        href="mailto:layanan@lkpp.go.id"
        className="group bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3.5 rounded-xl text-base font-bold flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300 shadow-md flex-1 min-w-[140px]"
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
      >
        <Mail className="w-4 h-4" />
        <span className="text-sm sm:text-base">Email Kami</span>
      </motion.a>
      
      <motion.a
        href="tel:+622157902323"
        className="group bg-white text-gray-900 border border-gray-200 px-6 py-3.5 rounded-xl text-base font-bold flex items-center justify-center space-x-2 hover:border-cyan-500 hover:shadow-lg transition-all duration-300 shadow-md flex-1 min-w-[140px]"
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
      >
        <Phone className="w-4 h-4" />
        <span className="text-sm sm:text-base">Telepon</span>
      </motion.a>

      <motion.a
        href="https://wa.me/622157902323"
        className="group bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3.5 rounded-xl text-base font-bold flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300 shadow-md flex-1 min-w-[140px]"
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
      >
        <MessageCircle className="w-4 h-4" />
        <span className="text-sm sm:text-base">WhatsApp</span>
      </motion.a>
    </motion.div>
  )
}