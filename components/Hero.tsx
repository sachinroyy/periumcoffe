'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Star, Coffee } from 'lucide-react'
import Image from 'next/image'
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-start justify-center overflow-hidden pt-10">
      {/* Background with gradient */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-dark-primary via-dark-secondary to-dark-primary" /> */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FEF5E6] via-[#E6C7A8] to-[#8B4513]" />

      {/* Animated background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-[#FEF5E6]/30 via-[#E6C7A8]/20 to-[#8B4513]/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-tl from-[#FEF5E6]/25 via-[#D2691E]/15 to-transparent rounded-full blur-3xl"
          animate={{ 
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-dark-accent/10 backdrop-blur-sm border border-dark-accent/20 rounded-full px-4 py-2 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Coffee className="w-4 h-4 text-dark-accent" />
              <span className="text-sm text-dark-accent font-medium">Premium Quality Coffee</span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-poppins font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Experience the
              <span className="block text-dark-accent">Perfect Brew</span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl text-dark-muted mb-8 max-w-lg mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Discover our hand-roasted premium coffee beans, sourced from the finest plantations around the world. Every cup tells a story of craftsmanship and passion.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <motion.button
                className="bg-dark-accent text-dark-primary px-8 py-4 rounded-full font-semibold font-poppins hover:bg-dark-accent/90 transition-all duration-300 flex items-center justify-center gap-2 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Shop Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                className="border border-dark-accent text-dark-accent px-8 py-4 rounded-full font-semibold font-poppins hover:bg-dark-accent hover:text-dark-primary transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Collection
              </motion.button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-dark-accent text-dark-accent" />
                ))}
                <span className="text-sm text-dark-muted ml-2">4.9/5 Rating</span>
              </div>
              <div className="text-sm text-dark-muted">
                <span className="font-semibold text-dark-text">10K+</span> Happy Customers
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* Glassmorphism card */}
              <motion.div
                className="absolute inset-0 bg-dark-accent/10 backdrop-blur-md border border-dark-accent/20 rounded-3xl transform rotate-6"
                animate={{ rotate: [6, 8, 6] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <img src="/img/hero02.webp" alt="Hero" className="absolute left-0 top-0 w-1/2 h-full object-cover rounded-l-3xl" />
                <img src="/img/hero02.webp" alt="Hero" className="absolute right-0 top-10 w-1/3 h-full object-cover rounded-r-3xl" />
              </motion.div>
              
              {/* Main image placeholder */}
              <motion.div
                className="relative bg-dark-secondary/50 backdrop-blur-sm border border-dark-accent/20 rounded-3xl p-8 h-96 flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                
                

              >
                
                <div className="text-center overflow-hidden">
                  <p className="text-dark-muted">Premium Coffee Collection</p>
                  <motion.img 
                    src="/img/cup.webp" 
                    alt="Hero" 
                    className="object-cover rounded-3xl"
                    animate={{ 
                      scale: [1, 1],
                      rotate: [0, 0.5, -0.5, 0],
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 0.5,
                    }}
                  />
                </div>
              </motion.div>

              {/* Floating elements */}
              <motion.div
                className="absolute -top-4 -right-4 bg-dark-accent text-dark-primary rounded-full w-20 h-20 flex items-center justify-center font-bold text-lg shadow-lg"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                NEW
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 bg-dark-secondary/90 backdrop-blur-sm border border-dark-accent/20 rounded-2xl px-4 py-2 shadow-lg"
                animate={{ 
                  y: [0, 10, 0],
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <p className="text-sm font-semibold text-dark-accent">Free Shipping</p>
                <p className="text-xs text-dark-muted">On orders above $50</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-dark-accent/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-dark-accent rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  )
}
