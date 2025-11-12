"use client"

// app/page.tsx (Updated Main Page)
import {
  Award,
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  Phone,
  Shield
} from 'lucide-react'
import AnimatedSection from './components/AnimatedSection'
import HeroSection from './components/HeroSection'
import ModernCTA from './components/ModernCTA'
import ModernHeader from './components/ModernHeader'
import ModernServiceCard from './components/ModernServiceCard'
import StatsSection from './components/StatsSection'
import { motion } from 'framer-motion'

const services = [
  {
    title: "Pemberi Keterangan Ahli",
    description: "Layanan pemberian keterangan atau pendapat ahli di bidang hukum pengadaan barang/jasa pemerintah untuk instansi dan pemangku kepentingan.",
    iconName: "Scale" as const,
    slug: "pemberi-keterangan-ahli"
  },
  {
    title: "Pemberian Pendapat Hukum",
    description: "Analisis dan rekomendasi hukum tertulis terhadap permasalahan dalam pelaksanaan pengadaan barang/jasa pemerintah.",
    iconName: "FileText" as const,
    slug: "pemberian-pendapat-hukum"
  },
  {
    title: "Pendampingan Hukum",
    description: "Pendampingan hukum komprehensif dalam seluruh tahapan proses pengadaan barang/jasa pemerintah.",
    iconName: "Users" as const,
    slug: "advisor-hukum"
  },
  {
    title: "Layanan Pengaduan",
    description: "Layanan pengaduan masyarakat terkait dugaan pelanggaran hukum dalam proses pengadaan barang/jasa pemerintah.",
    iconName: "MessageSquare" as const,
    slug: "layanan-pengaduan"
  },
  {
    title: "Mediasi Sengketa",
    description: "Fasilitasi mediasi dan konsultasi hukum dalam menyelesaikan sengketa pengadaan barang/jasa pemerintah.",
    iconName: "Handshake" as const,
    slug: "penyelesaian-sengketa"
  }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <ModernHeader />
      
      <main className="relative">
        <HeroSection />

        {/* Stats Section */}
        <StatsSection />

        {/* About Section */}
        <AnimatedSection id="tentang" className="py-12 lg:py-16 bg-white relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                {/* Content */}
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="inline-flex items-center space-x-2 bg-cyan-50 rounded-xl px-4 py-2 border border-cyan-100">
                      <span className="text-sm font-black text-cyan-600">TENTANG KAMI</span>
                    </div>
                    
                    <h2 className="text-2xl lg:text-3xl xl:text-4xl font-black text-gray-900 leading-tight">
                      Layanan Hukum
                      <span className="block bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                        LKPP
                      </span>
                    </h2>
                    
                    <div className="space-y-3 text-base text-gray-600 leading-relaxed">
                      <p>
                        <strong>Lembaga Kebijakan Pengadaan Barang/Jasa Pemerintah (LKPP)</strong> 
                        menyediakan layanan hukum profesional untuk mendukung seluruh tahapan 
                        pengadaan barang/jasa pemerintah.
                      </p>
                      <p>
                        Dengan tim ahli hukum yang berpengalaman, kami memastikan setiap 
                        kegiatan pengadaan berjalan sesuai prinsip keadilan, transparansi, 
                        dan kepatuhan terhadap peraturan perundang-undangan.
                      </p>
                    </div>

                    {/* Features List */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        "Tim ahli hukum berpengalaman",
                        "Layanan lengkap satu atap", 
                        "Proses transparan dan akuntabel",
                        "Support untuk instansi pemerintah",
                        "Layanan gratis",
                        "Update regulasi terbaru"
                      ].map((feature, index) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg hover:bg-cyan-50 transition-colors duration-300"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="font-medium text-gray-700 text-sm">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Visual */}
                <div className="relative">
                  <div className="bg-gradient-to-br from-cyan-600 to-blue-600 rounded-2xl lg:rounded-3xl p-6 text-white shadow-xl">
                    <div className="space-y-4">
                      {[
                        {
                          icon: Award,
                          title: "Berpengalaman 10+ Tahun",
                          desc: "Tim ahli dengan track record terbukti"
                        },
                        {
                          icon: Shield,
                          title: "Legalitas Terjamin",
                          desc: "Sesuai standar hukum terbaru"
                        },
                        {
                          icon: Clock,
                          title: "Proses Cepat & Tepat",
                          desc: "Solusi efisien dan efektif"
                        }
                      ].map((item, index) => (
                        <motion.div
                          key={item.title}
                          className="flex items-center space-x-3 p-3 bg-white/10 rounded-xl backdrop-blur-sm"
                          whileHover={{ scale: 1.02 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                            <item.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-black text-sm lg:text-base">{item.title}</h3>
                            <p className="text-cyan-100 text-xs lg:text-sm">{item.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400/20 rounded-full blur-xl"></div>
                  <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-cyan-400/20 rounded-full blur-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Services Section */}
        <section id="layanan" className="py-12 lg:py-16 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <AnimatedSection className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-white rounded-xl px-4 py-2 shadow-md border border-gray-100 mb-4">
                <span className="text-sm font-black text-cyan-600">LAYANAN UNGGULAN</span>
              </div>
              
              <h2 className="text-2xl lg:text-3xl xl:text-4xl font-black text-gray-900 mb-3">
                Layanan LKPP
                <span className="block bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Untuk Instansi Pemerintah
                </span>
              </h2>
              
              <p className="text-base lg:text-lg text-gray-600 max-w-2xl mx-auto">
                Berbagai layanan hukum profesional yang komprehensif untuk mendukung 
                kelancaran proses pengadaan barang/jasa pemerintah
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
              {services.map((service, index) => (
                <ModernServiceCard
                  key={index}
                  title={service.title}
                  description={service.description}
                  index={index}
                  iconName={service.iconName}
                  slug={service.slug}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="kontak" className="py-12 lg:py-16 bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <AnimatedSection className="text-center">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20 mb-4">
                <span className="text-sm font-black text-white">SIAP MEMBANTU</span>
              </div>
              
              <h2 className="text-2xl lg:text-3xl xl:text-4xl font-black text-white mb-4">
                Butuh Bantuan
                <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Hukum PBJ?
                </span>
              </h2>
              
              <p className="text-base lg:text-lg text-gray-300 max-w-2xl mx-auto mb-6 leading-relaxed">
                Tim ahli hukum LKPP siap membantu menyelesaikan permasalahan 
                hukum dalam pengadaan barang/jasa pemerintah dengan solusi profesional.
              </p>

              <ModernCTA />

              {/* Contact Info */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-6 text-white">
                {[
                  { icon: Phone, text: '(021) 5790-2323' },
                  { icon: Mail, text: 'layanan@lkpp.go.id' },
                  { icon: MapPin, text: 'Jakarta, Indonesia' }
                ].map((item, index) => (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20"
                  >
                    <item.icon className="w-3 h-3" />
                    <span className="font-medium text-xs sm:text-sm">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 lg:py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {/* Brand */}
            <div className="col-span-1 lg:col-span-2">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-black">LKPP</h2>
                  <p className="text-xs text-gray-400">Layanan Hukum PBJ</p>
                </div>
              </div>
              <p className="text-gray-400 max-w-md text-sm leading-relaxed">
                Lembaga Kebijakan Pengadaan Barang/Jasa Pemerintah menyediakan 
                layanan hukum profesional untuk mendukung pengadaan yang transparan, 
                akuntabel, dan sesuai regulasi.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-black text-base mb-3">NAVIGASI</h3>
              <ul className="space-y-2">
                {['Beranda', 'Layanan', 'Tentang', 'Kontak'].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-gray-400 hover:text-white transition-colors text-sm font-medium block py-1"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-black text-base mb-3">KONTAK</h3>
              <div className="space-y-2 text-gray-400 text-sm">
                <p>Gedung LKPP</p>
                <p>Jl. Medan Merdeka Selatan No. 17</p>
                <p>Jakarta Pusat 10110</p>
                <p>Email: layanan@lkpp.go.id</p>
                <p>Telp: (021) 5790-2323</p>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-slate-800 mt-6 pt-6 text-center">
            <p className="text-gray-400 text-xs">
              © {new Date().getFullYear()} Lembaga Kebijakan Pengadaan Barang/Jasa Pemerintah (LKPP). All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}