import React from 'react'
import { Heart } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="py-6 md:py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center">
          <p className="text-slate-400 flex items-center justify-center gap-2 text-sm md:text-base">
            Built with <Heart size={16} className="text-red-500" /> by Venkatesh Prasad
          </p>
          <p className="text-slate-500 text-xs md:text-sm mt-2">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
