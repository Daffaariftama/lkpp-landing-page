// app/layanan/[slug]/page.tsx
'use client'

import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Clock, Users, CheckCircle, FileText, Shield, Scale, MessageSquare, Handshake } from 'lucide-react'
import Link from 'next/link'
import ModernHeader from '../../components/ModernHeader'
import ModernCTA from '../../components/ModernCTA'

const serviceData = {
  'pemberi-keterangan-ahli': {
    title: 'Pemberi Keterangan Ahli',
    description: 'Layanan profesional memberikan keterangan atau pendapat ahli di bidang hukum pengadaan barang dan jasa untuk instansi pemerintah dan pihak terkait.',
    icon: Scale,
    color: 'from-cyan-500 to-blue-500',
    features: [
      'Pendapat hukum yang komprehensif',
      'Analisis mendalam berdasarkan regulasi terbaru',
      'Dokumen legal yang terpercaya',
      'Tim ahli berpengalaman 10+ tahun'
    ],
    process: [
      {
        step: '1',
        title: 'Konsultasi Awal',
        description: 'Diskusi kebutuhan dan pengumpulan dokumen terkait'
      },
      {
        step: '2',
        title: 'Analisis Hukum',
        description: 'Penelaahan mendalam oleh tim ahli hukum'
      },
      {
        step: '3',
        title: 'Penyusunan Pendapat',
        description: 'Pembuatan dokumen keterangan ahli yang komprehensif'
      },
      {
        step: '4',
        title: 'Delivery & Follow-up',
        description: 'Penyerahan hasil dan konsultasi lanjutan'
      }
    ],
    benefits: [
      'Klarifikasi hukum yang akurat',
      'Dasar pengambilan keputusan yang kuat',
      'Pencegahan potensi sengketa',
      'Kepatuhan regulasi terjamin'
    ],
    duration: '3-7 Hari Kerja',
    price: 'Mulai dari Rp 5.000.000'
  },
  'pemberian-pendapat-hukum': {
    title: 'Pemberian Pendapat Hukum',
    description: 'Analisis dan rekomendasi hukum tertulis terhadap permasalahan dalam pelaksanaan kegiatan PBJ untuk memastikan kepatuhan terhadap peraturan perundang-undangan.',
    icon: FileText,
    color: 'from-green-500 to-emerald-500',
    features: [
      'Analisis regulasi terkini',
      'Rekomendasi solusi praktis',
      'Dokumen terstruktur dan jelas',
      'Update perkembangan hukum'
    ],
    process: [
      {
        step: '1',
        title: 'Identifikasi Masalah',
        description: 'Pemetaan isu hukum dan kebutuhan spesifik'
      },
      {
        step: '2',
        title: 'Research Hukum',
        description: 'Studi regulasi dan yurisprudensi terkait'
      },
      {
        step: '3',
        title: 'Drafting Pendapat',
        description: 'Penyusunan analisis dan rekomendasi hukum'
      },
      {
        step: '4',
        title: 'Review & Finalisasi',
        description: 'Quality control dan penyempurnaan dokumen'
      }
    ],
    benefits: [
      'Kepastian hukum yang jelas',
      'Minimasi risiko legal',
      'Efisiensi proses pengadaan',
      'Dokumen yang dapat dipertanggungjawabkan'
    ],
    duration: '5-10 Hari Kerja',
    price: 'Mulai dari Rp 3.500.000'
  },
  'advisor-hukum': {
    title: 'Advisor Hukum',
    description: 'Pendampingan hukum komprehensif dalam seluruh tahapan proses pengadaan barang dan jasa, dari perencanaan hingga penyelesaian kontrak.',
    icon: Users,
    color: 'from-purple-500 to-pink-500',
    features: [
      'Pendampingan end-to-end',
      'Tim dedicated advisor',
      'Monitoring berkelanjutan',
      'Support 24/7'
    ],
    process: [
      {
        step: '1',
        title: 'Perencanaan',
        description: 'Penyusunan strategi dan dokumen perencanaan'
      },
      {
        step: '2',
        title: 'Pelaksanaan',
        description: 'Pendampingan proses lelang/pemilihan'
      },
      {
        step: '3',
        title: 'Kontrak',
        description: 'Review dan finalisasi dokumen kontrak'
      },
      {
        step: '4',
        title: 'Evaluasi',
        description: 'Monitoring implementasi dan evaluasi'
      }
    ],
    benefits: [
      'Proses pengadaan yang aman',
      'Kepatuhan regulasi terjamin',
      'Efisiensi waktu dan biaya',
      'Risk management yang optimal'
    ],
    duration: 'Berdasarkan Kebutuhan',
    price: 'Mulai dari Rp 15.000.000/bulan'
  },
  'layanan-pengaduan': {
    title: 'Layanan Pengaduan',
    description: 'Sarana terpercaya untuk menyampaikan laporan atau pengaduan terkait dugaan pelanggaran hukum dalam proses pengadaan barang dan jasa.',
    icon: MessageSquare,
    color: 'from-orange-500 to-red-500',
    features: [
      'Sistem pengaduan terintegrasi',
      'Proses investigasi yang objektif',
      'Kerahasiaan terjamin',
      'Follow-up yang transparan'
    ],
    process: [
      {
        step: '1',
        title: 'Penerimaan Pengaduan',
        description: 'Registrasi dan validasi laporan'
      },
      {
        step: '2',
        title: 'Investigasi',
        description: 'Pemeriksaan fakta dan bukti'
      },
      {
        step: '3',
        title: 'Analisis',
        description: 'Penilaian hukum dan rekomendasi'
      },
      {
        step: '4',
        title: 'Tindak Lanjut',
        description: 'Implementasi hasil investigasi'
      }
    ],
    benefits: [
      'Mekanisme pengaduan yang jelas',
      'Perlindungan bagi pelapor',
      'Peningkatan akuntabilitas',
      'Pencegahan fraud'
    ],
    duration: '14-30 Hari Kerja',
    price: 'Gratis'
  },
  'penyelesaian-sengketa': {
    title: 'Penyelesaian Sengketa',
    description: 'Fasilitasi mediasi dan konsultasi hukum dalam menyelesaikan sengketa pengadaan barang dan jasa secara cepat, adil, dan transparan.',
    icon: Handshake,
    color: 'from-indigo-500 to-purple-500',
    features: [
      'Mediasi yang netral',
      'Tim mediator berpengalaman',
      'Proses cepat dan efisien',
      'Solusi win-win solution'
    ],
    process: [
      {
        step: '1',
        title: 'Assesment Awal',
        description: 'Analisis akar masalah dan posisi hukum'
      },
      {
        step: '2',
        title: 'Mediasi',
        description: 'Fasilitasi negosiasi antara pihak'
      },
      {
        step: '3',
        title: 'Penyusunan Kesepakatan',
        description: 'Drafting dokumen penyelesaian'
      },
      {
        step: '4',
        title: 'Implementasi',
        description: 'Monitoring pelaksanaan kesepakatan'
      }
    ],
    benefits: [
      'Hemat waktu dan biaya',
      'Hubungan bisnis tetap terjaga',
      'Kepastian hukum',
      'Solusi yang berkelanjutan'
    ],
    duration: '7-21 Hari Kerja',
    price: 'Mulai dari Rp 7.500.000'
  }
}

export default function ServiceDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const service = serviceData[slug as keyof typeof serviceData]

  if (!service) {
    return (
      <div className="min-h-screen bg-white">
        <ModernHeader />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-black text-gray-900 mb-4">Layanan Tidak Ditemukan</h1>
          <Link href="/#layanan" className="text-cyan-600 hover:text-cyan-700 font-semibold">
            Kembali ke Layanan
          </Link>
        </div>
      </div>
    )
  }

  const IconComponent = service.icon

  return (
    <div className="min-h-screen bg-white">
      <ModernHeader />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 text-sm text-gray-600 mb-8"
          >
            <Link href="/" className="hover:text-cyan-600 transition-colors">Beranda</Link>
            <span>/</span>
            <Link href="/#layanan" className="hover:text-cyan-600 transition-colors">Layanan</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">{service.title}</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center space-x-2 bg-cyan-50 rounded-2xl px-4 py-2 border border-cyan-100">
                <span className="text-sm font-black text-cyan-600">LAYANAN DETAIL</span>
              </div>

              <h1 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
                {service.title}
              </h1>

              <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
                {service.description}
              </p>

              {/* Quick Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-lg border border-gray-100">
                  <Clock className="w-5 h-5 text-cyan-600" />
                  <div>
                    <div className="text-sm text-gray-600">Durasi</div>
                    <div className="font-bold text-gray-900">{service.duration}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-lg border border-gray-100">
                  <Calendar className="w-5 h-5 text-cyan-600" />
                  <div>
                    <div className="text-sm text-gray-600">Investasi</div>
                    <div className="font-bold text-gray-900">{service.price}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="#order"
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-center hover:shadow-xl transition-all duration-300"
                >
                  Konsultasi Sekarang
                </Link>
                <Link
                  href="/#layanan"
                  className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-2xl font-bold text-center hover:border-cyan-500 hover:text-cyan-600 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali</span>
                </Link>
              </div>
            </motion.div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className={`w-32 h-32 bg-gradient-to-r ${service.color} rounded-3xl flex items-center justify-center shadow-2xl mx-auto lg:mx-0 lg:ml-auto`}>
                <IconComponent className="w-16 h-16 text-white" />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-10 -left-10 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl"></div>
              <div className="absolute bottom-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 lg:mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4">
              Keunggulan Layanan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Mengapa memilih layanan {service.title} dari kami?
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {service.features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{feature}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 lg:mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4">
              Proses Layanan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Alur kerja yang jelas dan terstruktur untuk hasil optimal
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {service.process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative text-center"
              >
                {/* Step Number */}
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <span className="text-white font-black text-xl">{step.step}</span>
                </div>

                {/* Content */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 h-full">
                  <h3 className="font-black text-gray-900 text-lg mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* Connector Line */}
                {index < service.process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-3/4 w-full h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 -z-10"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-6">
                Manfaat yang Anda Dapatkan
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Dengan layanan {service.title}, Anda akan mendapatkan berbagai manfaat strategis untuk organisasi Anda.
              </p>

              <div className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-4 p-4 bg-cyan-50 rounded-xl border border-cyan-100"
                  >
                    <Shield className="w-5 h-5 text-cyan-600 flex-shrink-0" />
                    <span className="font-semibold text-gray-900">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-cyan-600 to-blue-600 rounded-3xl p-8 text-white shadow-2xl">
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl lg:text-5xl font-black mb-2">{service.price.split(' ')[0]}</div>
                    <div className="text-cyan-100 text-lg">{service.price.split(' ').slice(1).join(' ')}</div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-cyan-500/30">
                      <span>Durasi Layanan</span>
                      <span className="font-semibold">{service.duration}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-cyan-500/30">
                      <span>Tim Ahli</span>
                      <span className="font-semibold">Berpengalaman</span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <span>Support</span>
                      <span className="font-semibold">24/7 Available</span>
                    </div>
                  </div>

                  <Link
                    href="#order"
                    className="block w-full bg-white text-cyan-600 text-center py-4 rounded-xl font-bold hover:bg-cyan-50 transition-all duration-300"
                  >
                    Mulai Sekarang
                  </Link>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-400/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="order" className="py-16 lg:py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg rounded-2xl px-6 py-3 border border-white/20 mb-6">
              <span className="text-sm font-black text-white">SIAP MEMULAI?</span>
            </div>
            
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-6">
              Konsultasi {service.title}
            </h2>
            
            <p className="text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed">
              Mulai percayakan kebutuhan hukum PBJ Anda kepada tim ahli kami. 
              Dapatkan solusi terbaik untuk organisasi Anda.
            </p>

            <ModernCTA />
          </motion.div>
        </div>
      </section>
    </div>
  )
}