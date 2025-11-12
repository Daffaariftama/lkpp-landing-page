// app/layanan/[slug]/page.tsx
'use client'

import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Clock, Users, CheckCircle, FileText, Shield, Scale, MessageSquare, Handshake, User, Book, ClipboardList, Phone, Mail, MapPin } from 'lucide-react'
import Link from 'next/link'
import ModernHeader from '@/app/components/ModernHeader'
import ModernCTA from '@/app/components/ModernCTA'

const serviceData = {
  'pemberi-keterangan-ahli': {
    title: 'Pemberi Keterangan Ahli',
    description: 'Layanan profesional pemberian keterangan atau pendapat ahli di bidang hukum pengadaan barang/jasa pemerintah untuk instansi pemerintah dan pemangku kepentingan terkait.',
    icon: Scale,
    color: 'from-cyan-500 to-blue-500',
    features: [
      'Pendapat hukum yang komprehensif dan objektif',
      'Analisis mendalam berdasarkan regulasi pengadaan terbaru',
      'Dokumen legal yang terpercaya dan akuntabel',
      'Tim ahli LKPP berpengalaman lebih dari 10 tahun'
    ],
    process: [
      {
        step: '1',
        title: 'Permohonan Layanan',
        description: 'Pemohon mengajukan permohonan melalui sistem LKPP atau datang langsung'
      },
      {
        step: '2',
        title: 'Verifikasi Administrasi',
        description: 'Tim LKPP melakukan verifikasi kelengkapan dokumen permohonan'
      },
      {
        step: '3',
        title: 'Analisis Hukum Mendalam',
        description: 'Tim ahli LKPP melakukan penelitian dan analisis hukum komprehensif'
      },
      {
        step: '4',
        title: 'Penerbitan Keterangan Ahli',
        description: 'Penerbitan dokumen keterangan ahli yang resmi dan dapat dipertanggungjawabkan'
      }
    ],
    benefits: [
      'Klarifikasi hukum yang akurat dan terpercaya',
      'Dasar pengambilan keputusan yang kuat bagi instansi',
      'Pencegahan potensi sengketa pengadaan',
      'Kepatuhan terhadap regulasi pengadaan pemerintah'
    ],
    duration: '5-10 Hari Kerja',
    price: 'GRATIS',
    pic: {
      name: 'Dr. Ahmad Wijaya, S.H., M.H.',
      position: 'Kepala Bidang Bantuan Hukum LKPP',
      email: 'ahmad.wijaya@lkpp.go.id',
      phone: '(021) 5790-2323 ext. 101'
    },
    legalBasis: [
      'Peraturan Presiden No. 16 Tahun 2018 tentang Pengadaan Barang/Jasa Pemerintah',
      'Peraturan LKPP No. 8 Tahun 2018 tentang Pedoman Pelaksanaan Pengadaan Barang/Jasa Pemerintah',
      'Peraturan Kepala LKPP No. 13 Tahun 2021 tentang Standar Pelayanan Bantuan Hukum',
      'Keputusan Menteri Pendayagunaan Aparatur Negara dan Reformasi Birokrasi No. 15 Tahun 2020'
    ],
    sop: [
      'Penerimaan permohonan keterangan ahli melalui kanal resmi LKPP',
      'Verifikasi administrasi dan kelengkapan dokumen pendukung',
      'Penugasan tim ahli sesuai bidang kompetensi dan keahlian',
      'Penelitian dan analisis hukum mendalam oleh tim ahli',
      'Konsultasi dengan unit kerja terkait di LKPP',
      'Penyusunan draft keterangan ahli',
      'Review dan validasi internal oleh atasan pejabat',
      'Penandatanganan dokumen oleh pejabat yang berwenang',
      'Penyerahan hasil kepada pemohon dengan bukti terima',
      'Pendokumentasian dan arsip elektronik'
    ]
  },
  'pemberian-pendapat-hukum': {
    title: 'Pemberian Pendapat Hukum',
    description: 'Layanan analisis dan rekomendasi hukum tertulis terhadap permasalahan dalam pelaksanaan pengadaan barang/jasa pemerintah untuk memastikan kepatuhan terhadap ketentuan perundang-undangan.',
    icon: FileText,
    color: 'from-green-500 to-emerald-500',
    features: [
      'Analisis regulasi pengadaan pemerintah terkini',
      'Rekomendasi solusi hukum yang praktis dan implementatif',
      'Dokumen pendapat hukum yang terstruktur dan jelas',
      'Update perkembangan regulasi pengadaan secara berkala'
    ],
    process: [
      {
        step: '1',
        title: 'Pengajuan Permohonan',
        description: 'Instansi pemerintah mengajukan permohonan pendapat hukum'
      },
      {
        step: '2',
        title: 'Studi Kelayakan',
        description: 'Analisis kelayakan permohonan dan lingkup permasalahan'
      },
      {
        step: '3',
        title: 'Penelitian Hukum',
        description: 'Research mendalam terhadap regulasi dan yurisprudensi terkait'
      },
      {
        step: '4',
        title: 'Penerbitan Pendapat Hukum',
        description: 'Penerbitan dokumen pendapat hukum yang resmi'
      }
    ],
    benefits: [
      'Kepastian hukum yang jelas bagi pengambil kebijakan',
      'Minimasi risiko hukum dalam pelaksanaan pengadaan',
      'Efisiensi proses pengadaan barang/jasa pemerintah',
      'Dokumen hukum yang dapat dipertanggungjawabkan secara administratif'
    ],
    duration: '7-14 Hari Kerja',
    price: 'GRATIS',
    pic: {
      name: 'Diana Sari, S.H., M.Kn.',
      position: 'Koordinator Analisis Hukum LKPP',
      email: 'diana.sari@lkpp.go.id',
      phone: '(021) 5790-2323 ext. 102'
    },
    legalBasis: [
      'Undang-Undang No. 30 Tahun 2014 tentang Administrasi Pemerintahan',
      'Peraturan Pemerintah No. 12 Tahun 2017 tentang Pembinaan dan Pengawasan Penyelenggaraan Pengadaan Barang/Jasa Pemerintah',
      'Peraturan LKPP No. 13 Tahun 2021 tentang Pedoman Penyusunan Pendapat Hukum',
      'Peraturan Kepala LKPP No. 5 Tahun 2022 tentang Standar Teknis Pemberian Pendapat Hukum'
    ],
    sop: [
      'Penerimaan permohonan pendapat hukum melalui SIPBJ',
      'Analisis kelayakan dan lingkup permohonan',
      'Pembentukan tim analisis hukum yang kompeten',
      'Studi dokumen dan regulasi pengadaan terkait',
      'Konsultasi dengan direktorat teknis terkait',
      'Penyusunan draft pendapat hukum',
      'Diskusi internal dan validasi kelayakan',
      'Review oleh tim quality assurance LKPP',
      'Penandatanganan oleh pejabat yang berwenang',
      'Pengiriman hasil melalui kanal resmi LKPP'
    ]
  },
  'advisor-hukum': {
    title: 'Pendampingan Hukum',
    description: 'Layanan pendampingan hukum komprehensif dalam seluruh tahapan proses pengadaan barang/jasa pemerintah, mulai dari perencanaan hingga penyelesaian kontrak.',
    icon: Users,
    color: 'from-purple-500 to-pink-500',
    features: [
      'Pendampingan end-to-end proses pengadaan',
      'Tim dedicated dari LKPP yang berpengalaman',
      'Monitoring dan evaluasi berkelanjutan',
      'Dukungan teknis hukum 24/7 melalui helpdesk'
    ],
    process: [
      {
        step: '1',
        title: 'Permohonan Pendampingan',
        description: 'Instansi mengajukan permohonan pendampingan hukum'
      },
      {
        step: '2',
        title: 'Assesment Kebutuhan',
        description: 'Analisis kebutuhan dan penyusunan rencana pendampingan'
      },
      {
        step: '3',
        title: 'Implementasi Pendampingan',
        description: 'Pelaksanaan pendampingan sesuai tahapan pengadaan'
      },
      {
        step: '4',
        title: 'Evaluasi dan Pelaporan',
        description: 'Monitoring dan evaluasi hasil pendampingan'
      }
    ],
    benefits: [
      'Proses pengadaan yang aman secara hukum',
      'Kepatuhan regulasi pengadaan terjamin',
      'Efisiensi waktu dan sumber daya instansi',
      'Optimalisasi pengelolaan risiko hukum'
    ],
    duration: 'Sesuai Durasi Pengadaan',
    price: 'GRATIS',
    pic: {
      name: 'Budi Santoso, S.H., LL.M.',
      position: 'Koordinator Pendampingan Hukum LKPP',
      email: 'budi.santoso@lkpp.go.id',
      phone: '(021) 5790-2323 ext. 103'
    },
    legalBasis: [
      'Undang-Undang No. 2 Tahun 2017 tentang Jasa Konstruksi',
      'Peraturan Presiden No. 12 Tahun 2021 tentang Pengadaan Barang/Jasa Pemerintah secara Elektronik',
      'Peraturan LKPP No. 11 Tahun 2020 tentang Pedoman Pendampingan Hukum',
      'Keputusan Kepala LKPP No. 8 Tahun 2023 tentang Standar Pelayanan Pendampingan Teknis'
    ],
    sop: [
      'Penerimaan permohonan pendampingan melalui aplikasi LKPP',
      'Kick-off meeting dan needs assessment bersama instansi',
      'Penyusunan rencana kerja pendampingan hukum',
      'Penugasan tim pendamping dari LKPP',
      'Pendampingan tahap perencanaan pengadaan',
      'Assistensi proses pelaksanaan pengadaan elektronik',
      'Review dan pembahasan dokumen kontrak',
      'Monitoring implementasi kontrak pengadaan',
      'Penyelesaian masalah hukum selama implementasi',
      'Penyusunan laporan akhir pendampingan',
      'Evaluasi kinerja dan rekomendasi perbaikan'
    ]
  },
  'layanan-pengaduan': {
    title: 'Layanan Pengaduan Masyarakat',
    description: 'Layanan pengaduan masyarakat terkait dugaan pelanggaran hukum dalam proses pengadaan barang/jasa pemerintah dengan mekanisme yang transparan dan akuntabel.',
    icon: MessageSquare,
    color: 'from-orange-500 to-red-500',
    features: [
      'Sistem pengaduan terintegrasi dan terpadu',
      'Proses investigasi yang independen dan objektif',
      'Kerahasiaan identitas pelapor terjamin',
      'Mekanisme follow-up yang transparan dan berkelanjutan'
    ],
    process: [
      {
        step: '1',
        title: 'Pengaduan Masyarakat',
        description: 'Masyarakat menyampaikan pengaduan melalui kanal resmi LKPP'
      },
      {
        step: '2',
        title: 'Verifikasi Awal',
        description: 'Tim LKPP melakukan verifikasi kelayakan pengaduan'
      },
      {
        step: '3',
        title: 'Investigasi Mendalam',
        description: 'Pemeriksaan fakta dan bukti secara komprehensif'
      },
      {
        step: '4',
        title: 'Tindak Lanjut',
        description: 'Implementasi hasil investigasi dan rekomendasi'
      }
    ],
    benefits: [
      'Mekanisme pengaduan yang mudah diakses masyarakat',
      'Perlindungan hukum bagi pelapor pengaduan',
      'Peningkatan akuntabilitas penyelenggara pengadaan',
      'Pencegahan praktik kecurangan dalam pengadaan'
    ],
    duration: '14-30 Hari Kerja',
    price: 'GRATIS',
    pic: {
      name: 'Maya Pertiwi, S.H., M.H.',
      position: 'Koordinator Layanan Pengaduan LKPP',
      email: 'pengaduan@lkpp.go.id',
      phone: '(021) 5790-2323 ext. 104'
    },
    legalBasis: [
      'Undang-Undang No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik',
      'Undang-Undang No. 31 Tahun 1999 tentang Pemberantasan Tindak Pidana Korupsi',
      'Peraturan LKPP No. 2 Tahun 2022 tentang Sistem Pengelolaan Pengaduan',
      'Peraturan Ombudsman RI tentang Penanganan Pengaduan Masyarakat'
    ],
    sop: [
      'Registrasi pengaduan melalui multiple channel (online, offline, telepon)',
      'Verifikasi identitas pelapor dengan sistem kerahasiaan',
      'Klasifikasi dan prioritisasi pengaduan berdasarkan urgensi',
      'Pembentukan tim investigasi independen dari LKPP',
      'Pengumpulan bukti dan informasi dari berbagai sumber',
      'Analisis fakta hukum dan ketidaksesuaian regulasi',
      'Penyusunan laporan hasil investigasi',
      'Koordinasi dengan instansi terkait untuk tindak lanjut',
      'Pemberian feedback kepada pelapor tentang perkembangan',
      'Monitoring implementasi rekomendasi perbaikan'
    ]
  },
  'penyelesaian-sengketa': {
    title: 'Mediasi Penyelesaian Sengketa',
    description: 'Layanan fasilitasi mediasi dan konsultasi hukum dalam menyelesaikan sengketa pengadaan barang/jasa pemerintah secara cepat, adil, dan berorientasi pada penyelesaian damai.',
    icon: Handshake,
    color: 'from-indigo-500 to-purple-500',
    features: [
      'Proses mediasi yang netral dan tidak memihak',
      'Tim mediator LKPP yang kompeten dan berpengalaman',
      'Mekanisme penyelesaian yang cepat dan efisien',
      'Pendekatan win-win solution bagi semua pihak'
    ],
    process: [
      {
        step: '1',
        title: 'Permohonan Mediasi',
        description: 'Pihak yang bersengketa mengajukan permohonan mediasi'
      },
      {
        step: '2',
        title: 'Assesmen Konflik',
        description: 'Analisis akar masalah dan posisi hukum masing-masing pihak'
      },
      {
        step: '3',
        title: 'Proses Mediasi',
        description: 'Fasilitasi negosiasi dan dialog konstruktif antar pihak'
      },
      {
        step: '4',
        title: 'Kesepakatan Bersama',
        description: 'Penyusunan dan penandatanganan berita acara kesepakatan'
      }
    ],
    benefits: [
      'Penghematan waktu dan biaya dibanding proses litigasi',
      'Hubungan kerja antar pihak tetap terjaga dengan baik',
      'Kepastian hukum melalui kesepakatan yang mengikat',
      'Solusi berkelanjutan yang dapat diimplementasikan'
    ],
    duration: '7-21 Hari Kerja',
    price: 'GRATIS',
    pic: {
      name: 'Dr. Rizki Ananda, S.H., M.Hum.',
      position: 'Koordinator Mediasi dan Penyelesaian Sengketa LKPP',
      email: 'mediasi@lkpp.go.id',
      phone: '(021) 5790-2323 ext. 105'
    },
    legalBasis: [
      'Undang-Undang No. 30 Tahun 1999 tentang Arbitrase dan Alternatif Penyelesaian Sengketa',
      'Peraturan Pemerintah No. 58 Tahun 2005 tentang Pengelolaan Keuangan Daerah',
      'Peraturan LKPP No. 9 Tahun 2021 tentang Mekanisme Penyelesaian Sengketa',
      'Peraturan Mahkamah Agung No. 1 Tahun 2016 tentang Prosedur Mediasi'
    ],
    sop: [
      'Penerimaan permohonan mediasi dari para pihak yang bersengketa',
      'Analisis jurisdiksi dan kelayakan kasus untuk mediasi',
      'Kesepakatan para pihak untuk menyelesaikan sengketa melalui mediasi',
      'Penunjukan mediator independen dari roster mediator LKPP',
      'Penyelenggaraan sesi mediasi dan fasilitasi negosiasi',
      'Fasilitasi pencapaian kesepakatan yang acceptable bagi semua pihak',
      'Penyusunan akta kesepakatan mediasi yang mengikat secara hukum',
      'Penandatanganan berita acara oleh para pihak dan mediator',
      'Monitoring implementasi kesepakatan mediasi',
      'Evaluasi hasil dan penutupan kasus mediasi'
    ]
  }
}

export default function ServiceDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const service = serviceData[slug as keyof typeof serviceData]

  if (!service) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
        <ModernHeader />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl lg:text-3xl font-black text-gray-900 mb-4">Layanan Tidak Ditemukan</h1>
          <Link href="/#layanan" className="text-cyan-600 hover:text-cyan-700 font-semibold text-base">
            Kembali ke Layanan
          </Link>
        </div>
      </div>
    )
  }

  const IconComponent = service.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      <ModernHeader />
      
      {/* Hero Section */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden border-b border-gray-200">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 text-sm text-gray-600 mb-6"
          >
            <Link href="/" className="hover:text-cyan-600 transition-colors text-xs sm:text-sm">Beranda</Link>
            <span>/</span>
            <Link href="/#layanan" className="hover:text-cyan-600 transition-colors text-xs sm:text-sm">Layanan</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold text-xs sm:text-sm">{service.title}</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center space-x-2 bg-blue-50 rounded-xl px-3 py-1.5 border border-blue-100">
                <span className="text-xs font-black text-blue-600">LAYANAN LKPP</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed">
                {service.description}
              </p>

              {/* Quick Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-md border border-gray-100">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <div>
                    <div className="text-xs text-gray-600">Waktu Penyelesaian</div>
                    <div className="font-bold text-gray-900 text-sm">{service.duration}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-md border border-gray-100">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <div>
                    <div className="text-xs text-gray-600">Biaya Layanan</div>
                    <div className="font-bold text-green-600 text-sm">{service.price}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Link
                  href="#order"
                  className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-6 py-3 rounded-xl font-bold text-center hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
                >
                  Ajukan Permohonan
                </Link>
                <Link
                  href="/#layanan"
                  className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-bold text-center hover:border-blue-500 hover:text-blue-600 transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base"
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
              className="relative mt-6 lg:mt-0"
            >
              <div className={`w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center shadow-lg mx-auto lg:mx-0 lg:ml-auto`}>
                <IconComponent className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-white" />
              </div>
              
              {/* Badge Layanan Gratis */}
              <div className="absolute -top-2 -right-2 bg-green-500 text-white px-2 py-1 rounded-full font-bold text-xs shadow-md">
                GRATIS
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-6 -left-4 w-16 h-16 bg-blue-500/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-6 -right-4 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-8 lg:mb-12"
          >
            <h2 className="text-2xl lg:text-3xl font-black text-gray-900 mb-3">
              Fitur Layanan
            </h2>
            <p className="text-base lg:text-lg text-gray-600 max-w-2xl mx-auto">
              Keunggulan layanan {service.title} yang disediakan oleh LKPP
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 max-w-4xl mx-auto">
            {service.features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="flex items-start space-x-3 p-4 bg-white rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r ${service.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1">{feature}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-8 lg:mb-12"
          >
            <h2 className="text-2xl lg:text-3xl font-black text-gray-900 mb-3">
              Alur Layanan
            </h2>
            <p className="text-base lg:text-lg text-gray-600 max-w-2xl mx-auto">
              Prosedur standar pelayanan {service.title} di LKPP
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto">
            {service.process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="relative text-center"
              >
                {/* Step Number */}
                <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md`}>
                  <span className="text-white font-black text-sm sm:text-base">{step.step}</span>
                </div>

                {/* Content */}
                <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 h-full">
                  <h3 className="font-black text-gray-900 text-sm sm:text-base mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* Connector Line */}
                {index < service.process.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-3/4 w-full h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 -z-10"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PIC Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-8 lg:mb-12"
          >
            <h2 className="text-2xl lg:text-3xl font-black text-gray-900 mb-3">
              Penanggung Jawab Layanan
            </h2>
            <p className="text-base lg:text-lg text-gray-600 max-w-2xl mx-auto">
              Pejabat LKPP yang bertanggung jawab atas layanan ini
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100 shadow-md"
            >
              <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center shadow-md`}>
                  <User className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-1">{service.pic.name}</h3>
                  <p className="text-sm sm:text-base text-blue-600 font-semibold mb-3">{service.pic.position}</p>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-gray-600 text-xs sm:text-sm">
                      <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{service.pic.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600 text-xs sm:text-sm">
                      <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{service.pic.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Legal Basis Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-8 lg:mb-12"
          >
            <h2 className="text-2xl lg:text-3xl font-black text-gray-900 mb-3">
              Dasar Hukum
            </h2>
            <p className="text-base lg:text-lg text-gray-600 max-w-2xl mx-auto">
              Landasan hukum yang menjadi acuan dalam pelaksanaan layanan LKPP
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
            >
              <div className="flex items-center space-x-2 mb-4">
                <Book className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600" />
                <h3 className="text-lg sm:text-xl font-black text-gray-900">Peraturan Perundang-undangan</h3>
              </div>
              <div className="space-y-3">
                {service.legalBasis.map((basis, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors duration-300"
                  >
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">{index + 1}</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{basis}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SOP Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-8 lg:mb-12"
          >
            <h2 className="text-2xl lg:text-3xl font-black text-gray-900 mb-3">
              Prosedur Operasional Standar
            </h2>
            <p className="text-base lg:text-lg text-gray-600 max-w-2xl mx-auto">
              Tahapan prosedur standar yang menjamin kualitas layanan LKPP
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
            >
              <div className="flex items-center space-x-2 mb-4">
                <ClipboardList className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600" />
                <h3 className="text-lg sm:text-xl font-black text-gray-900">Tahapan Prosedur Layanan</h3>
              </div>
              <div className="space-y-2">
                {service.sop.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="flex items-start space-x-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 group"
                  >
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-xs font-bold">{index + 1}</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base pt-0.5">{step}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <h2 className="text-2xl lg:text-3xl font-black text-gray-900 mb-4">
                Manfaat Layanan
              </h2>
              <p className="text-base lg:text-lg text-gray-600 mb-6">
                Manfaat yang diperoleh instansi pemerintah dengan menggunakan layanan {service.title} dari LKPP.
              </p>

              <div className="space-y-3">
                {service.benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-blue-100 shadow-sm"
                  >
                    <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0" />
                    <span className="font-semibold text-gray-900 text-sm sm:text-base">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-6 text-white shadow-lg">
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-black mb-1 text-green-300">{service.price}</div>
                    <div className="text-blue-100 text-sm sm:text-base">Tidak Dipungut Biaya</div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-blue-500/30">
                      <span className="text-sm">Waktu Penyelesaian</span>
                      <span className="font-semibold text-sm">{service.duration}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-blue-500/30">
                      <span className="text-sm">Tim LKPP</span>
                      <span className="font-semibold text-sm">Berpengalaman</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm">Layanan</span>
                      <span className="font-semibold text-sm">Resmi Pemerintah</span>
                    </div>
                  </div>

                  <Link
                    href="#order"
                    className="block w-full bg-white text-blue-600 text-center py-3 rounded-lg font-bold hover:bg-blue-50 transition-all duration-300 text-sm sm:text-base"
                  >
                    Ajukan Sekarang
                  </Link>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-cyan-400/20 rounded-full blur-xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Order Section */}
      <section id="order" className="py-12 lg:py-16 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-8 lg:mb-12"
          >
            <h2 className="text-2xl lg:text-3xl font-black text-gray-900 mb-3">
              Ingin Menggunakan Layanan?
            </h2>
            <p className="text-base lg:text-lg text-gray-600 max-w-2xl mx-auto">
              Ajukan permohonan layanan {service.title} secara gratis melalui kanal resmi LKPP
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-6 lg:p-8 text-white shadow-lg"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
                <div>
                  <h3 className="text-xl lg:text-2xl font-black mb-3">
                    Siap Mengajukan Permohonan?
                  </h3>
                  <p className="text-blue-100 text-sm lg:text-base leading-relaxed mb-4">
                    Hubungi tim LKPP sekarang untuk informasi lebih lanjut dan panduan pengajuan permohonan layanan {service.title}.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-blue-300" />
                      <span className="font-semibold text-sm">Tim Ahli Pemerintah Berpengalaman</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-blue-300" />
                      <span className="font-semibold text-sm">Proses Cepat dan Akuntabel</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-blue-300" />
                      <span className="font-semibold text-sm">Layanan Resmi dan Terpercaya</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <h4 className="text-lg font-black mb-3">Kontak Penanggung Jawab</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <User className="w-3 h-3 text-blue-300" />
                      <span>{service.pic.name}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <FileText className="w-3 h-3 text-blue-300" />
                      <span>{service.pic.position}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Phone className="w-3 h-3 text-blue-300" />
                      <span>{service.pic.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Mail className="w-3 h-3 text-blue-300" />
                      <span>{service.pic.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-xl px-3 py-1.5 border border-white/20 mb-4">
              <span className="text-xs font-black text-white">LAYANAN PEMERINTAH</span>
            </div>
            
            <h2 className="text-2xl lg:text-3xl font-black text-white mb-4">
              Ajukan Permohonan {service.title}
            </h2>
            
            <p className="text-base lg:text-lg text-gray-300 max-w-2xl mx-auto mb-6 leading-relaxed">
              Manfaatkan layanan {service.title} dari LKPP secara gratis. 
              Dapatkan pendampingan hukum profesional untuk pengadaan barang/jasa pemerintah Anda.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-md mx-auto">
              <a
                href={`mailto:${service.pic.email}`}
                className="bg-white text-blue-600 px-5 py-2.5 rounded-xl font-bold hover:shadow-lg transition-all duration-300 flex items-center space-x-2 text-sm sm:text-base flex-1 min-w-[140px] justify-center"
              >
                <Mail className="w-4 h-4" />
                <span>Email Permohonan</span>
              </a>
              <a
                href={`tel:${service.pic.phone.replace(/[^\d+]/g, '')}`}
                className="bg-green-500 text-white px-5 py-2.5 rounded-xl font-bold hover:shadow-lg transition-all duration-300 flex items-center space-x-2 text-sm sm:text-base flex-1 min-w-[140px] justify-center"
              >
                <Phone className="w-4 h-4" />
                <span>Hubungi LKPP</span>
              </a>
            </div>

            <div className="mt-6 text-blue-200 text-xs sm:text-sm">
              <p>Alamat LKPP: Jl. Medan Merdeka Selatan No. 17, Jakarta Pusat 10110</p>
              <p>Website: www.lkpp.go.id | Call Center: (021) 5790-2323</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}