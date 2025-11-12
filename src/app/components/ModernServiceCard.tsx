// components/ModernServiceCard.tsx
'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Scale, 
  FileText, 
  Users, 
  MessageSquare, 
  Handshake,
  ArrowRight
} from 'lucide-react'
import Link from 'next/link'

const iconMap = {
  Scale,
  FileText,
  Users,
  MessageSquare,
  Handshake
} as const

interface ServiceCardProps {
  title: string
  description: string
  index: number
  iconName: keyof typeof iconMap
  slug: string
}

const gradientColors = [
  'from-cyan-500 to-blue-500',
  'from-green-500 to-emerald-500',
  'from-purple-500 to-pink-500',
  'from-orange-500 to-red-500',
  'from-indigo-500 to-purple-500'
]

export default function ModernServiceCard({ 
  title, 
  description, 
  index, 
  iconName,
  slug 
}: ServiceCardProps) {
  const IconComponent = iconMap[iconName]
  const gradient = gradientColors[index % gradientColors.length]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
      }}
      viewport={{ once: true, margin: "-50px" }}
      className="h-full group"
    >
      <Link href={`/layanan/${slug}`}>
        <Card className="h-full bg-white border-0 shadow-md hover:shadow-lg transition-all duration-300 group overflow-hidden relative cursor-pointer">
          {/* Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
          
          <div className="relative z-10 h-full flex flex-col">
            <CardContent className="p-5 flex-1 flex flex-col">
              {/* Icon */}
              <div
                className={`w-12 h-12 bg-gradient-to-r ${gradient} rounded-lg flex items-center justify-center shadow-md mb-4 group-hover:scale-105 transition-transform duration-300`}
              >
                <IconComponent className="w-5 h-5 text-white" />
              </div>

              {/* Content */}
              <div className="flex-1 space-y-3">
                <h3 className="font-black text-gray-900 text-lg group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-blue-600 transition-all duration-300 leading-tight">
                  {title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed text-sm group-hover:text-gray-700 transition-colors duration-300 line-clamp-3">
                  {description}
                </p>
              </div>

              {/* Hover Action */}
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 group-hover:border-cyan-100 transition-colors duration-300">
                <span className="text-sm font-semibold text-gray-500 group-hover:text-cyan-600 transition-colors duration-300">
                  Detail Layanan
                </span>
                <div
                  className={`w-6 h-6 bg-gradient-to-r ${gradient} rounded flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}