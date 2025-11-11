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
      className="flex flex-col sm:flex-row gap-4 justify-center items-stretch"
    >
      <motion.a
        href="mailto:hukum-pbj@instansi.go.id"
        className="group bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-2xl text-lg font-black flex items-center justify-center space-x-3 hover:shadow-2xl transition-all duration-300 shadow-lg relative overflow-hidden flex-1 min-w-[200px]"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <Mail className="w-5 h-5" />
        <span>Email Kami</span>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={false}
        />
      </motion.a>
      
      <motion.a
        href="tel:+622112345678"
        className="group bg-white text-gray-900 border-2 border-gray-200 px-8 py-4 rounded-2xl text-lg font-black flex items-center justify-center space-x-3 hover:border-cyan-500 hover:shadow-2xl transition-all duration-300 shadow-lg relative overflow-hidden flex-1 min-w-[200px]"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <Phone className="w-5 h-5" />
        <span>Telepon</span>
      </motion.a>

      <motion.a
        href="https://wa.me/622112345678"
        className="group bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-2xl text-lg font-black flex items-center justify-center space-x-3 hover:shadow-2xl transition-all duration-300 shadow-lg relative overflow-hidden flex-1 min-w-[200px]"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </motion.a>
    </motion.div>
  )
}