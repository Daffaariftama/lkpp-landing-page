// components/AnimatedContactInfo.tsx
'use client'

export default function AnimatedContactInfo() {
  return (
    <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 justify-center items-center mb-8 lg:mb-12">
      <div className="flex items-center space-x-2 lg:space-x-3 text-white bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 lg:px-6 lg:py-4 w-full sm:w-auto justify-center">
        <span className="font-semibold text-sm lg:text-base">(021) 1234-5678</span>
      </div>
      
      <div className="flex items-center space-x-2 lg:space-x-3 text-white bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 lg:px-6 lg:py-4 w-full sm:w-auto justify-center">
        <span className="font-semibold text-sm lg:text-base">hukum-pbj@instansi.go.id</span>
      </div>
      
      <div className="flex items-center space-x-2 lg:space-x-3 text-white bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 lg:px-6 lg:py-4 w-full sm:w-auto justify-center">
        <span className="font-semibold text-sm lg:text-base">Jakarta, Indonesia</span>
      </div>
    </div>
  )
}