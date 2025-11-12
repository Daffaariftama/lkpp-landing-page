// components/HeroSection.tsx
'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Shield, FileCheck, Users, Calendar } from 'lucide-react'

export default function HeroSection() {
  const features = [
    { icon: Shield, text: 'Perlindungan Hukum', color: 'from-cyan-500 to-blue-500' },
    { icon: FileCheck, text: 'Kepatuhan Regulasi', color: 'from-green-500 to-emerald-500' },
    { icon: Users, text: 'Tim Profesional', color: 'from-purple-500 to-pink-500' },
  ]

  const stats = [
    { number: "500+", label: "Kasus Berhasil" },
    { number: "99%", label: "Kepuasan Klien" },
    { number: "50+", label: "Instansi Terlayani" },
  ]

  return (
    <section id="beranda" className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 pt-20">
      {/* Static Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="min-h-screen flex items-center py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
            {/* Text Content */}
            <div className="text-center lg:text-left space-y-6 lg:space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="space-y-6"
              >
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-2.5 border border-white/20"
                >
                  <span className="text-sm font-bold text-white">LAYANAN HUKUM LKPP</span>
                </motion.div>
                
                {/* Main Heading */}
                <div className="space-y-4">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
                    <span className="text-white">Layanan Hukum</span>
                    <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                      PBJ Terpercaya
                    </span>
                  </h1>
                  
                  <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    Layanan profesional LKPP untuk mendukung pengadaan barang/jasa pemerintah 
                    yang transparan, akuntabel, dan sesuai regulasi.
                  </p>
                </div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="grid grid-cols-3 gap-3 py-4"
                >
                  {stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className="text-center"
                    >
                      <div className="text-2xl sm:text-3xl font-black text-white">{stat.number}</div>
                      <div className="text-xs sm:text-sm text-gray-400 font-medium">{stat.label}</div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-2 justify-center lg:justify-start"
              >
                {features.map((feature, index) => (
                  <div
                    key={feature.text}
                    className={`flex items-center space-x-2 bg-gradient-to-r ${feature.color} text-white rounded-xl px-3 py-2.5 shadow-md`}
                  >
                    <feature.icon className="w-4 h-4" />
                    <span className="font-bold text-sm">{feature.text}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-3 pt-4 justify-center lg:justify-start"
              >
                <a
                  href="#layanan"
                  className="bg-white text-slate-900 px-6 py-3.5 rounded-xl text-base font-bold flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300 shadow-md"
                >
                  <span>Lihat Layanan</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                
                <a
                  href="#kontak"
                  className="border-2 border-white text-white px-6 py-3.5 rounded-xl text-base font-bold flex items-center justify-center space-x-2 hover:bg-white hover:text-slate-900 transition-all duration-300"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Konsultasi Gratis</span>
                </a>
              </motion.div>
            </div>

            {/* Visual Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative mt-8 lg:mt-0"
            >
              {/* Main Card */}
              <div className="relative z-10">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl lg:rounded-3xl p-6 border border-white/20 shadow-xl">
                  {/* Floating Elements */}
                  <div className="absolute -top-3 -right-3 w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  
                  <div className="absolute -bottom-3 -left-3 w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                    <FileCheck className="w-5 h-5 text-white" />
                  </div>

                  <div className="space-y-4 relative z-10">
                    {/* Card Items */}
                    {[
                      {
                        icon: Users,
                        title: "Konsultasi Hukum",
                        desc: "Tim ahli siap membantu",
                        color: "from-cyan-500 to-blue-500"
                      },
                      {
                        icon: Shield,
                        title: "Perlindungan PBJ",
                        desc: "Legalitas terjamin 100%",
                        color: "from-green-500 to-emerald-500"
                      },
                      {
                        icon: FileCheck,
                        title: "Dokumen Legal",
                        desc: "Sesuai regulasi terbaru",
                        color: "from-purple-500 to-pink-500"
                      }
                    ].map((item, index) => (
                      <div
                        key={item.title}
                        className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm"
                      >
                        <div className={`w-10 h-10 bg-gradient-to-r ${item.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-sm sm:text-base">{item.title}</h3>
                          <p className="text-gray-300 text-xs sm:text-sm">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Background Decoration */}
              <div className="absolute top-4 -right-4 w-16 h-16 bg-cyan-400/20 rounded-full blur-xl"></div>
              <div className="absolute bottom-4 -left-4 w-20 h-20 bg-blue-400/20 rounded-full blur-xl"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}