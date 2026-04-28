'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Coffee, Zap, Battery, BatteryLow, Sparkles } from 'lucide-react'

export default function SplitScreenBanner() {
  const [hoveredSide, setHoveredSide] = useState<'before' | 'after' | null>(null)

  return (
    <section className="relative py-10 lg:py-10 overflow-hidden bg-dark-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold mb-4">
            The Coffee <span className="text-dark-accent">Transformation</span>
          </h2>
          <p className="text-lg text-dark-muted max-w-2xl mx-auto">
            Experience the remarkable difference a perfect cup of coffee can make to your day
          </p>
        </motion.div>

        {/* Split Screen Container */}
        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl">
            {/* Left Side - Before Coffee */}
            <motion.div
              className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-8 lg:p-12 min-h-[400px] lg:min-h-[500px]"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredSide('before')}
              onMouseLeave={() => setHoveredSide(null)}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%23666666\" fill-opacity=\"0.3\"%3E%3Cpath d=\"M0 0h40v40H0z\"/%3E%3Cpath d=\"M20 20h20v20H20z\"/%3E%3C/g%3E%3C/svg%3E')"
                }} />
              </div>

              <div className="relative z-10 h-full flex flex-col justify-between">
                {/* Top Content */}
                <div>
                  <motion.div
                    className="inline-flex items-center gap-2 bg-red-500/20 backdrop-blur-sm border border-red-500/30 rounded-full px-4 py-2 mb-6"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <BatteryLow className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-red-400 font-medium">Low Energy</span>
                  </motion.div>

                  <motion.h3
                    className="text-2xl sm:text-3xl lg:text-4xl font-poppins font-bold mb-4 text-gray-300"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    Before Coffee
                  </motion.h3>

                  <motion.p
                    className="text-gray-400 mb-6 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    Feeling drained, unfocused, and struggling to start your day? 
                    The morning fog clouds your productivity and motivation.
                  </motion.p>
                </div>

                {/* Person Illustration */}
                <motion.div
                  className="flex justify-center items-end"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gray-700 rounded-full flex items-center justify-center mb-4 relative">
                      <div className="text-6xl">😴</div>
                      <motion.div
                        className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full"
                        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                    <div className="flex gap-2 justify-center">
                      <BatteryLow className="w-6 h-6 text-red-400" />
                      <span className="text-red-400 text-sm font-medium">10% Battery</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Hover Effect */}
              {hoveredSide === 'before' && (
                <motion.div
                  className="absolute inset-0 bg-red-500/10 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.div>

            {/* Center Divider */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:block">
              <motion.div
                className="w-16 h-16 bg-dark-accent rounded-full flex items-center justify-center shadow-lg"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <ArrowRight className="w-8 h-8 text-dark-primary rotate-0 lg:rotate-90" />
              </motion.div>
            </div>

            {/* Right Side - After Coffee */}
            <motion.div
              className="relative bg-gradient-to-br from-dark-accent/20 to-dark-accent/10 p-8 lg:p-12 min-h-[400px] lg:min-h-[500px]"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredSide('after')}
              onMouseLeave={() => setHoveredSide(null)}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%23d4af37\" fill-opacity=\"0.3\"%3E%3Ccircle cx=\"20\" cy=\"20\" r=\"10\"/%3E%3C/g%3E%3C/svg%3E')"
                }} />
              </div>

              <div className="relative z-10 h-full flex flex-col justify-between">
                {/* Top Content */}
                <div>
                  <motion.div
                    className="inline-flex items-center gap-2 bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-full px-4 py-2 mb-6"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <Battery className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400 font-medium">High Energy</span>
                  </motion.div>

                  <motion.h3
                    className="text-2xl sm:text-3xl lg:text-4xl font-poppins font-bold mb-4 text-dark-accent"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    After Coffee
                  </motion.h3>

                  <motion.p
                    className="text-gray-900 mb-6 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    Energized, focused, and ready to conquer the day! 
                    Your productivity soars and creativity flows with every sip.
                  </motion.p>
                </div>

                {/* Person Illustration */}
                <motion.div
                  className="flex justify-center items-end"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="text-center">
                    <div className="w-32 h-32 bg-dark-accent/20 rounded-full flex items-center justify-center mb-4 relative border-2 border-dark-accent/30">
                      <div className="text-6xl">⚡</div>
                      <motion.div
                        className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full"
                        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      />
                    </div>
                    <div className="flex gap-2 justify-center">
                      <Battery className="w-6 h-6 text-green-400" />
                      <span className="text-green-400 text-sm font-medium">100% Battery</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Hover Effect */}
              {hoveredSide === 'after' && (
                <motion.div
                  className="absolute inset-0 bg-green-500/10 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.div>
          </div>

          {/* Mobile Divider */}
          <div className="flex justify-center my-8 lg:hidden">
            <motion.div
              className="w-12 h-12 bg-dark-accent rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <ArrowRight className="w-6 h-6 text-dark-primary" />
            </motion.div>
          </div>
        </div>

        {/* Featured Product & CTA Section */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Featured Product */}
          {/* <div className="bg-dark-secondary/30 backdrop-blur-sm border border-dark-accent/20 rounded-2xl p-8 max-w-md mx-auto mb-8">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Coffee className="w-8 h-8 text-dark-accent" />
              <h4 className="text-xl font-poppins font-bold text-dark-accent">Featured Product</h4>
            </div>
            <h5 className="text-lg font-semibold mb-2">Premium Energy Blend</h5>
            <p className="text-dark-muted mb-4">Our signature blend designed for maximum energy and focus</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl font-bold text-dark-accent">$24.99</span>
              <span className="text-dark-muted line-through">$29.99</span>
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">Save 17%</span>
            </div>
          </div> */}

          {/* CTA Button */}
          {/* <motion.button
            className="bg-dark-accent text-dark-primary px-8 py-4 rounded-full font-semibold font-poppins hover:bg-dark-accent/90 transition-all duration-300 flex items-center gap-2 mx-auto group shadow-lg hover:shadow-dark-accent/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Sparkles className="w-5 h-5" />
            Feel the Difference
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button> */}

          {/* Trust Indicators */}
          {/* <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 max-w-2xl mx-auto">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-2xl font-bold text-dark-accent mb-1">5 Hours</div>
              <div className="text-sm text-dark-muted">Sustained Energy</div>
            </motion.div>
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-2xl font-bold text-dark-accent mb-1">2x Focus</div>
              <div className="text-sm text-dark-muted">Mental Clarity</div>
            </motion.div>
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-2xl font-bold text-dark-accent mb-1">100%</div>
              <div className="text-sm text-dark-muted">Natural Ingredients</div>
            </motion.div>
          </div> */}
        </motion.div>
      </div>
    </section>
  )
}
