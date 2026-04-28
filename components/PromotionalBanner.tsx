'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Truck, Clock, Award } from 'lucide-react'
import Image from 'next/image'

export default function PromotionalBanner() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-primary/90 via-dark-secondary/80 to-dark-primary/90" />
        
        {/* Animated Background Elements */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23d4af37\" fill-opacity=\"0.05\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
          }}
        />
        
        {/* Coffee Bean Decorations */}
        <motion.div
          className="absolute top-10 left-10 text-6xl opacity-10"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          ☕
        </motion.div>
        <motion.div
          className="absolute bottom-10 right-10 text-6xl opacity-10"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          ☕
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-dark-accent/10 backdrop-blur-sm border border-dark-accent/20 rounded-full px-4 py-2 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Truck className="w-4 h-4 text-dark-accent" />
              <span className="text-sm text-dark-accent font-medium">Free Shipping on Orders $50+</span>
            </motion.div>

            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-poppins font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
            >
              Freshly Roasted
              <span className="block text-dark-accent">Coffee Delivered</span>
            </motion.h2>

            <motion.p
              className="text-lg sm:text-xl text-dark-muted mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Experience the perfect cup with our premium, hand-roasted coffee beans. 
              Sourced from the finest plantations and delivered fresh to your doorstep. 
              Join thousands of coffee lovers who've discovered their perfect brew.
            </motion.p>

            {/* Features */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                  <Clock className="w-5 h-5 text-dark-accent" />
                  <span className="font-semibold text-dark-text">Fresh Daily</span>
                </div>
                <p className="text-sm text-dark-muted">Roasted and shipped same day</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                  <Award className="w-5 h-5 text-dark-accent" />
                  <span className="font-semibold text-dark-text">Premium Quality</span>
                </div>
                <p className="text-sm text-dark-muted">100% Grade A+ Arabica beans</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                  <Truck className="w-5 h-5 text-dark-accent" />
                  <span className="font-semibold text-dark-text">Fast Delivery</span>
                </div>
                <p className="text-sm text-dark-muted">2-3 business days shipping</p>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.button
                className="bg-dark-accent text-dark-primary px-8 py-4 rounded-full font-semibold font-poppins hover:bg-dark-accent/90 transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg"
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
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Main Visual */}
            <div className="relative">
              {/* Background Image with Glassmorphism */}
              <div className="absolute inset-0">
                <Image
                  src="/img/hero01.webp"
                  alt="Premium Coffee"
                  fill
                  className="object-cover rounded-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-transparent backdrop-blur-sm rounded-3xl" />
              </div>
              
              {/* Glassmorphism Card */}
              <motion.div
                className="absolute inset-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl transform rotate-6"
                animate={{ rotate: [6, 8, 6] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              
              {/* Main Content Card */}
              <motion.div
                className="relative bg-dark-secondary/50 backdrop-blur-sm border border-dark-accent/20 rounded-3xl p-8 h-96 flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center">
                  <div className="grid grid-cols-2 gap-6 max-w-sm mx-auto">
                    <motion.div
                      className="bg-dark-primary/50 backdrop-blur-sm rounded-2xl p-6 border border-dark-accent/20 text-center"
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="text-4xl mb-2">☕</div>
                      <div className="text-2xl font-bold text-dark-accent">50+</div>
                      <div className="text-sm text-dark-muted">Coffee Varieties</div>
                    </motion.div>
                    <motion.div
                      className="bg-dark-primary/50 backdrop-blur-sm rounded-2xl p-6 border border-dark-accent/20 text-center"
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ duration: 0.2, delay: 0.1 }}
                    >
                      <div className="text-4xl mb-2">🌍</div>
                      <div className="text-2xl font-bold text-dark-accent">15+</div>
                      <div className="text-sm text-dark-muted">Countries</div>
                    </motion.div>
                    <motion.div
                      className="bg-dark-primary/50 backdrop-blur-sm rounded-2xl p-6 border border-dark-accent/20 text-center"
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ duration: 0.2, delay: 0.2 }}
                    >
                      <div className="text-4xl mb-2">⭐</div>
                      <div className="text-2xl font-bold text-dark-accent">4.9</div>
                      <div className="text-sm text-dark-muted">Avg Rating</div>
                    </motion.div>
                    <motion.div
                      className="bg-dark-primary/50 backdrop-blur-sm rounded-2xl p-6 border border-dark-accent/20 text-center"
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ duration: 0.2, delay: 0.3 }}
                    >
                      <div className="text-4xl mb-2">🚚</div>
                      <div className="text-2xl font-bold text-dark-accent">Free</div>
                      <div className="text-sm text-dark-muted">Shipping</div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge */}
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
                20% OFF
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
