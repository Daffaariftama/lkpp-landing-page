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
    { number: "50+", label: "Klien Terpercaya" },
  ]

  return (
    <section id="beranda" className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 pt-20">
      {/* Static Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="min-h-screen flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left space-y-6 lg:space-y-8">
              <div className="space-y-6">
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg rounded-2xl px-4 lg:px-6 py-2 lg:py-3 border border-white/20"
                >
                  <span className="text-sm font-bold text-white">Layanan Hukum Terpercaya</span>
                </motion.div>
                
                {/* Main Heading */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="space-y-4"
                >
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
                    <span className="text-white">Solusi Hukum</span>
                    <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                      PBJ Terpercaya
                    </span>
                  </h1>
                  
                  <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-2xl">
                    Partner terpercaya Anda dalam pengadaan barang dan jasa dengan 
                    layanan hukum profesional, transparan, dan berintegritas tinggi.
                  </p>
                </motion.div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="grid grid-cols-3 gap-4 py-4 lg:py-6"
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
              </div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-wrap gap-2 lg:gap-3 justify-center lg:justify-start"
              >
                {features.map((feature, index) => (
                  <div
                    key={feature.text}
                    className={`flex items-center space-x-2 bg-gradient-to-r ${feature.color} text-white rounded-xl lg:rounded-2xl px-3 lg:px-4 py-2 lg:py-3 shadow-lg`}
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
                transition={{ duration: 0.7, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-3 lg:gap-4 pt-4 lg:pt-6 justify-center lg:justify-start"
              >
                <a
                  href="#layanan"
                  className="group bg-white text-slate-900 px-6 lg:px-8 py-3 lg:py-4 rounded-xl lg:rounded-2xl text-base lg:text-lg font-bold flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300 shadow-lg"
                >
                  <span>Jelajahi Layanan</span>
                  <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                
                <a
                  href="#kontak"
                  className="group border-2 border-white text-white px-6 lg:px-8 py-3 lg:py-4 rounded-xl lg:rounded-2xl text-base lg:text-lg font-bold flex items-center justify-center space-x-2 hover:bg-white hover:text-slate-900 transition-all duration-300"
                >
                  <Calendar className="w-4 h-4 lg:w-5 lg:h-5" />
                  <span>Konsultasi Gratis</span>
                </a>
              </motion.div>
            </div>

            {/* Visual Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative mt-8 lg:mt-0"
            >
              {/* Main Card */}
              <div className="relative z-10">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl lg:rounded-3xl p-6 lg:p-8 border border-white/20 shadow-2xl">
                  {/* Floating Elements */}
                  <div className="absolute -top-3 -right-3 lg:-top-4 lg:-right-4 w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg">
                    <Shield className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
                  </div>
                  
                  <div className="absolute -bottom-3 -left-3 lg:-bottom-4 lg:-left-4 w-12 h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg">
                    <FileCheck className="w-4 h-4 lg:w-6 lg:h-6 text-white" />
                  </div>

                  <div className="space-y-4 lg:space-y-6 relative z-10">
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
                        className="flex items-center space-x-3 lg:space-x-4 p-3 lg:p-4 bg-white/5 rounded-xl lg:rounded-2xl border border-white/10 backdrop-blur-sm"
                      >
                        <div className={`w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-r ${item.color} rounded-lg lg:rounded-xl flex items-center justify-center flex-shrink-0`}>
                          <item.icon className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-base lg:text-lg">{item.title}</h3>
                          <p className="text-gray-300 text-sm">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Background Decoration */}
              <div className="absolute -z-10 top-4 -right-4 lg:top-10 lg:-right-10 w-20 h-20 lg:w-32 lg:h-32 bg-cyan-400/20 rounded-full blur-xl"></div>
              <div className="absolute -z-10 bottom-4 -left-4 lg:bottom-10 lg:-left-10 w-24 h-24 lg:w-40 lg:h-40 bg-blue-400/20 rounded-full blur-xl"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}