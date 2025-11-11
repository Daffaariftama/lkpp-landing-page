// app/page.tsx (Updated Main Page)
"use client";

import ModernHeader from "./components/ModernHeader";
import HeroSection from "./components/HeroSection";
import AnimatedSection from "./components/AnimatedSection";
import ModernServiceCard from "./components/ModernServiceCard";
import StatsSection from "./components/StatsSection";
import ModernCTA from "./components/ModernCTA";
import {
  Award,
  Shield,
  Clock,
  CheckCircle,
  Users,
  Phone,
  Mail,
} from "lucide-react";
import { motion } from "framer-motion";
import ServiceCardWithLink from "./components/ServiceCardWithLink";

const services = [
  {
    title: "Pemberi Keterangan Ahli",
    description: "Memberikan keterangan atau pendapat ahli di bidang hukum pengadaan barang dan jasa kepada instansi pemerintah atau pihak lain yang membutuhkan klarifikasi hukum dalam suatu kasus tertentu.",
    iconName: "Scale" as const,
    slug: "pemberi-keterangan-ahli"
  },
  {
    title: "Pemberian Pendapat Hukum",
    description: "Memberikan analisis dan rekomendasi hukum tertulis terhadap permasalahan yang dihadapi dalam pelaksanaan kegiatan PBJ agar sesuai dengan peraturan perundang-undangan yang berlaku.",
    iconName: "FileText" as const,
    slug: "pemberian-pendapat-hukum"
  },
  {
    title: "Advisor Hukum",
    description: "Memberikan pendampingan hukum dalam proses pengadaan mulai dari perencanaan, pelaksanaan, hingga penyelesaian kontrak agar seluruh tahapan berjalan sesuai prinsip keadilan dan kepatuhan hukum.",
    iconName: "Users" as const,
    slug: "advisor-hukum"
  },
  {
    title: "Layanan Pengaduan",
    description: "Menyediakan sarana bagi masyarakat atau pihak terkait untuk menyampaikan laporan atau pengaduan terkait dugaan pelanggaran hukum dalam proses pengadaan barang dan jasa.",
    iconName: "MessageSquare" as const,
    slug: "layanan-pengaduan"
  },
  {
    title: "Penyelesaian Sengketa",
    description: "Fasilitasi mediasi atau konsultasi hukum dalam menyelesaikan sengketa pengadaan barang dan jasa antara pihak-pihak terkait secara cepat, adil, dan transparan.",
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
        <AnimatedSection
          id="tentang"
          className="py-16 lg:py-24 bg-white relative overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Content */}
                <div className="space-y-8">
                  <div className="space-y-6">
                    <div className="inline-flex items-center space-x-2 bg-cyan-50 rounded-2xl px-6 py-3 border border-cyan-100">
                      <span className="text-sm font-black text-cyan-600">
                        TENTANG KAMI
                      </span>
                    </div>

                    <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-gray-900 leading-tight">
                      Partner Hukum
                      <span className="block bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                        PBJ Terpercaya
                      </span>
                    </h2>

                    <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                      <p>
                        <strong>
                          Bagian Permasalahan Hukum Pengadaan Barang dan Jasa
                        </strong>{" "}
                        berkomitmen untuk memberikan dukungan hukum yang
                        komprehensif dalam seluruh tahapan pengadaan dengan
                        standar profesional tertinggi.
                      </p>
                      <p>
                        Dengan tim ahli hukum yang berpengalaman lebih dari 10
                        tahun, kami memastikan setiap kegiatan PBJ berjalan
                        sesuai dengan prinsip keadilan, transparansi, dan
                        kepatuhan terhadap peraturan perundang-undangan.
                      </p>
                    </div>

                    {/* Features List */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        "Tim ahli hukum berpengalaman",
                        "Layanan lengkap satu atap",
                        "Proses transparan dan akuntabel",
                        "Support 24/7 untuk klien",
                        "Garansi kepuasan 100%",
                        "Update regulasi terbaru",
                      ].map((feature, index) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-cyan-50 transition-colors duration-300"
                        >
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="font-semibold text-gray-700 text-sm">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Visual */}
                <div className="relative">
                  <motion.div
                    className="relative z-10"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <div className="bg-gradient-to-br from-cyan-600 to-blue-600 rounded-3xl p-8 text-white shadow-2xl">
                      <div className="space-y-6">
                        {[
                          {
                            icon: Award,
                            title: "Berpengalaman 10+ Tahun",
                            desc: "Tim ahli dengan track record terbukti",
                          },
                          {
                            icon: Shield,
                            title: "Legalitas Terjamin",
                            desc: "Sesuai standar hukum terbaru",
                          },
                          {
                            icon: Clock,
                            title: "Proses Cepat & Tepat",
                            desc: "Solusi efisien dan efektif",
                          },
                        ].map((item, index) => (
                          <motion.div
                            key={item.title}
                            className="flex items-center space-x-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm"
                            whileHover={{ scale: 1.02 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                              <item.icon className="w-6 h-6" />
                            </div>
                            <div>
                              <h3 className="font-black text-lg">
                                {item.title}
                              </h3>
                              <p className="text-cyan-100 text-sm">
                                {item.desc}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Decorative Elements */}
                  <motion.div
                    className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-400/20 rounded-full blur-2xl"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 5, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute -bottom-6 -left-6 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl"
                    animate={{ scale: [1.2, 1, 1.2] }}
                    transition={{ duration: 6, repeat: Infinity }}
                  />
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Services Section */}
        <section
          id="layanan"
          className="py-16 lg:py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <AnimatedSection className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-white rounded-2xl px-6 py-3 shadow-2xl border border-gray-100 mb-6">
                <span className="text-sm font-black text-cyan-600">
                  LAYANAN UNGGULAN
                </span>
              </div>

              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-gray-900 mb-4">
                Layanan Profesional
                <span className="block bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Untuk Kebutuhan Anda
                </span>
              </h2>

              <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
                Berbagai layanan hukum profesional yang komprehensif untuk
                mendukung kelancaran proses Pengadaan Barang dan Jasa dengan
                standar tertinggi
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {services.map((service, index) => (
                <ServiceCardWithLink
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
        <section
          id="kontak"
          className="py-16 lg:py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 relative overflow-hidden"
        >
          {/* Animated Background */}
          <div className="absolute inset-0">
            <motion.div
              className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
              animate={{
                x: [0, 100, 0],
                y: [0, -50, 0],
              }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
              animate={{
                x: [0, -100, 0],
                y: [0, 50, 0],
              }}
              transition={{ duration: 10, repeat: Infinity }}
            />
          </div>

          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <AnimatedSection className="text-center">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg rounded-2xl px-6 py-3 border border-white/20 mb-6">
                <span className="text-sm font-black text-white">
                  SIAP MEMBANTU ANDA
                </span>
              </div>

              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-white mb-6">
                Butuh Bantuan
                <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Hukum PBJ?
                </span>
              </h2>

              <p className="text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed">
                Tim ahli hukum kami siap membantu menyelesaikan permasalahan
                hukum dalam pengadaan barang dan jasa dengan solusi yang
                profesional, cepat, dan terpercaya.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 text-white">
                {[
                  { icon: Phone, text: "(021) 1234-5678" },
                  { icon: Mail, text: "hukum-pbj@instansi.go.id" },
                  { icon: Users, text: "Jakarta, Indonesia" },
                ].map((item, index) => (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20"
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="font-semibold text-sm">{item.text}</span>
                  </motion.div>
                ))}
              </div>

              <ModernCTA />
            </AnimatedSection>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 lg:py-16 border-t border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="col-span-1 lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-black">BAGIAN HUKUM PBJ</h2>
                  <p className="text-sm text-gray-400">
                    Pengadaan Barang dan Jasa
                  </p>
                </div>
              </div>
              <p className="text-gray-400 max-w-md text-sm leading-relaxed">
                Memberikan layanan hukum yang profesional dan terpercaya dalam
                mendukung kegiatan Pengadaan Barang dan Jasa yang transparan,
                akuntabel, dan sesuai regulasi.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-black text-lg mb-4">NAVIGASI</h3>
              <ul className="space-y-3">
                {["Beranda", "Layanan", "Tentang", "Kontak"].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-gray-400 hover:text-white transition-colors text-sm font-medium hover:translate-x-1 transition-transform duration-300 block"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-black text-lg mb-4">KONTAK</h3>
              <div className="space-y-3 text-gray-400 text-sm">
                <p>Gedung Kantor Pusat</p>
                <p>Jl. Contoh Alamat No. 123</p>
                <p>Jakarta, Indonesia 12345</p>
                <p>Email: hukum-pbj@instansi.go.id</p>
                <p>Telp: (021) 1234-5678</p>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-slate-800 mt-8 lg:mt-12 pt-8 lg:pt-12 text-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Bagian Permasalahan Hukum PBJ. All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
