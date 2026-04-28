'use client'

import { motion } from 'framer-motion'
import { Coffee, Tag } from 'lucide-react'

export default function AnnouncementBar() {
  const announcementText = "COLD BREW SAVINGS ☕ | 10% OFF ON 1 | 15% OFF ON 2 | AUTO-APPLIED | FREE SHIPPING ON ORDERS $50+ | LIMITED TIME OFFER |"

  return (
    <div className="pt-2 mx-auto bg-[#3D2318] relative">
      {/* Gradient Overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
      
      {/* Scrolling Content */}
      <div className="relative py-2 w-full overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap items-center"
          animate={{
            x: [0, -1100]
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 15,
              ease: "linear",
            },
          }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {/* First set of text */}
          <div className="flex items-center space-x-12 px-6">
            <Coffee className="w-5 h-5 text-amber-300 flex-shrink-0" />
            <span className="text-sm font-bold tracking-widest uppercase ">
              {announcementText}
            </span>
            <Tag className="w-5 h-5 text-amber-300 flex-shrink-0" />
          </div>
          
          {/* Duplicate text for seamless loop */}
          <div className="flex items-center space-x-12 px-6">
            <Coffee className="w-5 h-5 text-amber-300 flex-shrink-0" />
            <span className="text-sm font-bold tracking-widest uppercase ">
              {announcementText}
            </span>
            <Tag className="w-5 h-5 text-amber-300 flex-shrink-0" />
          </div>
          
          {/* Third set for longer content */}
          <div className="flex items-center space-x-12 px-6">
            <Coffee className="w-5 h-5 text-amber-300 flex-shrink-0" />
            <span className="text-sm font-bold tracking-widest uppercase text-white">
              {announcementText}
            </span>
            <Tag className="w-5 h-5 text-amber-300 flex-shrink-0" />
          </div>
          
          {/* Fourth set for seamless loop */}
          <div className="flex items-center space-x-12 px-6">
            <Coffee className="w-5 h-5 text-amber-300 flex-shrink-0" />
            <span className="text-sm font-bold tracking-widest uppercase text-white">
              {announcementText}
            </span>
            <Tag className="w-5 h-5 text-amber-300 flex-shrink-0" />
          </div>
        </motion.div>
      </div>

      {/* Optional: Click overlay for redirect */}
      <motion.a
        href="#offers"
        className="absolute inset-0 cursor-pointer"
        whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
        transition={{ duration: 0.2 }}
        aria-label="View current offers and promotions"
      />

      {/* CSS Animation as backup */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-25%);
          }
        }
        
        .scroll-container:hover .scroll-content {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}
