// components/StatsSection.tsx
'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'

const stats = [
  { number: "500+", label: "Kasus Ditangani", suffix: "" },
  { number: "50", label: "Klien Terlayani", suffix: "+" },
  { number: "99", label: "Kepuasan Klien", suffix: "%" },
  { number: "24", label: "Layanan Support", suffix: "/7" }
]

export default function StatsSection() {
  return (
    <section className="py-12 lg:py-20 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-2xl lg:text-3xl xl:text-4xl font-black text-gray-900 mb-4">
            Terbukti & Terpercaya
          </h2>
          <p className="text-base lg:text-lg text-gray-600 max-w-2xl mx-auto">
            Ribuan klien telah mempercayakan urusan hukum PBJ mereka kepada kami
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="text-center border-0 shadow-lg hover:shadow-xl bg-white/80 backdrop-blur-sm transition-all duration-300 group">
                <CardContent className="p-4 lg:p-6">
                  <div className="space-y-2">
                    <div className="text-2xl lg:text-3xl xl:text-4xl font-black text-cyan-600">
                      {stat.number}{stat.suffix}
                    </div>
                    <p className="text-gray-600 font-bold text-sm group-hover:text-gray-900 transition-colors duration-300">
                      {stat.label}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}