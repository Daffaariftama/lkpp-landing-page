// components/ModernHeader.tsx
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Scale, Phone, Mail } from 'lucide-react'

export default function ModernHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Layanan', href: '#layanan' },
    { name: 'Tentang', href: '#tentang' },
    { name: 'Kontak', href: '#kontak' },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-gray-100' 
          : 'bg-transparent'
      }`}
    >
      {/* Top Bar - Only show on desktop */}
      <div className="hidden lg:block bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="w-3 h-3" />
                <span>(021) 1234-5678</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3 h-3" />
                <span>hukum-pbj@instansi.go.id</span>
              </div>
            </div>
            <div className="text-xs bg-white/20 px-3 py-1 rounded-full">
              🕒 Senin - Jumat: 08.00 - 17.00
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3 lg:py-4">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center space-x-3"
          >
            <div className="relative">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg">
                <Scale className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
              </div>
            </div>
            <div>
              <h1 className={`text-lg lg:text-xl font-black transition-colors ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}>
                HUKUM PBJ
              </h1>
              <p className={`text-xs transition-colors ${
                isScrolled ? 'text-gray-600' : 'text-white/90'
              }`}>
                Pengadaan Barang & Jasa
              </p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1">
            {menuItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`px-4 lg:px-6 py-2 lg:py-3 font-semibold transition-all duration-300 rounded-xl mx-1 text-sm lg:text-base ${
                  isScrolled 
                    ? 'text-gray-700 hover:text-cyan-600 hover:bg-cyan-50' 
                    : 'text-white hover:text-cyan-200 hover:bg-white/10'
                }`}
                whileHover={{ y: -1 }}
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          {/* CTA Button Desktop */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="hidden lg:block"
          >
            <motion.a
              href="#kontak"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 lg:px-8 py-2 lg:py-3 rounded-xl lg:rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 text-sm lg:text-base"
              whileHover={{ scale: 1.02 }}
            >
              Konsultasi Gratis
            </motion.a>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className={`xl:hidden p-2 transition-colors rounded-xl ${
              isScrolled 
                ? 'text-gray-700 bg-gray-100 hover:bg-gray-200' 
                : 'text-white bg-white/10 hover:bg-white/20'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="xl:hidden overflow-hidden"
            >
              <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-4 mb-4 shadow-2xl border border-gray-100">
                <div className="flex flex-col space-y-1">
                  {menuItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-gray-700 font-semibold py-3 px-4 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-all duration-300"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  ))}
                  <a
                    href="#kontak"
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-3 rounded-lg text-center font-bold hover:shadow-lg transition-all mt-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Konsultasi Gratis
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}