'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Coffee, Truck, Users, X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function OurStory() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const sliderData = [
    {
      title: "Our Heritage",
      description: "For over a decade, we've been perfecting the art of coffee roasting. Our commitment to quality and sustainability has made us a trusted name among coffee enthusiasts worldwide.",
      image: "/img/hero01.webp"
    },
    {
      title: "Our Process",
      description: "From bean selection to roasting profiles, every step is carefully monitored to ensure consistency and excellence in every batch we produce.",
      image: "/img/hero02.webp"
    },
    {
      title: "Our Mission",
      description: "We're dedicated to bringing you the finest coffee experience while supporting fair trade practices and sustainable farming methods across all our partner plantations.",
      image: "/img/slider01.webp"
    }
  ]

  const features = [
    {
      icon: Coffee,
      title: "GREAT QUALITY",
      subtitle: "FARM TO CUP",
      description: "100% Grade A+ Arabica coffee, hand-sourced from the finest plantations and roasted in-house for maximum freshness and flavor.",
      image: "☕"
    },
    {
      icon: Truck,
      title: "CONVENIENT",
      subtitle: "AS EASY AS INSTANT",
      description: "Custom-made filters for instant brewed coffee without extra equipment. Perfect for your busy lifestyle.",
      image: "🚚"
    },
    {
      icon: Users,
      title: "YOUR WAY",
      subtitle: "ENDLESSLY CUSTOMISABLE",
      description: "From light to dark roasts, single origins to blends - create your perfect coffee experience exactly how you like it.",
      image: "👥"
    }
  ]

  return (
    <>
      <section className="py-20 bg-dark-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold mb-4">
            OUR <span className="text-dark-accent">STORY</span>
          </h2>
          <p className="text-lg text-dark-muted max-w-2xl mx-auto">
            From farm to cup, we're passionate about delivering the finest coffee experience with every brew.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Card with glassmorphism */}
              <div className="relative h-full bg-dark-secondary/30 backdrop-blur-sm border border-dark-accent/20 rounded-3xl p-8 hover:border-dark-accent/40 transition-all duration-300 group-hover:transform group-hover:scale-105">
                {/* Icon/Image */}
                <motion.div
                  className="w-20 h-20 bg-dark-accent/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-dark-accent/20 transition-colors duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-3xl">{feature.image}</span>
                </motion.div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-xl font-bold font-poppins mb-2 group-hover:text-dark-accent transition-colors">
                    {feature.title}
                  </h3>
                  <h4 className="text-lg font-semibold text-dark-accent mb-4">
                    {feature.subtitle}
                  </h4>
                  <p className="text-dark-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Decorative element */}
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 bg-dark-accent rounded-full opacity-0 group-hover:opacity-100"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="bg-dark-accent text-dark-primary px-8 py-4 rounded-full font-semibold font-poppins hover:bg-dark-accent/90 transition-all duration-300 flex items-center gap-2 mx-auto group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
          >
            About Us
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Additional Story Section */}
        <motion.div
          className="mt-20 grid lg:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl lg:text-4xl font-poppins font-bold mb-6">
              Crafting Excellence Since <span className="text-dark-accent">2010</span>
            </h3>
            <div className="space-y-4 text-dark-muted">
              <p>
                Our journey began with a simple mission: to bring the world's finest coffee to every cup. 
                What started as a small roastery has grown into a passion-driven enterprise serving coffee 
                lovers across the globe.
              </p>
              <p>
                We believe that great coffee is more than just a beverage – it's an experience. From the 
                careful selection of beans to the precise art of roasting, every step is handled with 
                meticulous attention to detail.
              </p>
              <p>
                Today, we continue to innovate while staying true to our core values of quality, 
                sustainability, and community. Every bag we produce represents our commitment to excellence.
              </p>
            </div>
          </motion.div>

          {/* Right Content - Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative bg-gradient-to-br from-dark-accent/10 to-dark-secondary/30 backdrop-blur-sm border border-dark-accent/20 rounded-3xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="grid grid-cols-2 gap-6 max-w-sm mx-auto">
                  <motion.div
                    className="bg-dark-primary/50 backdrop-blur-sm rounded-2xl p-6 border border-dark-accent/20 hover:border-dark-accent/40 transition-all duration-300 group"
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-4xl mb-2">📅</div>
                    <div className="text-3xl font-bold text-dark-accent mb-1">13+</div>
                    <div className="text-sm font-semibold text-dark-muted">Years Experience</div>
                  </motion.div>
                  <motion.div
                    className="bg-dark-primary/50 backdrop-blur-sm rounded-2xl p-6 border border-dark-accent/20 hover:border-dark-accent/40 transition-all duration-300 group"
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-4xl mb-2">☕</div>
                    <div className="text-3xl font-bold text-dark-accent mb-1">50+</div>
                    <div className="text-sm font-semibold text-dark-muted">Coffee Varieties</div>
                  </motion.div>
                  <motion.div
                    className="bg-dark-primary/50 backdrop-blur-sm rounded-2xl p-6 border border-dark-accent/20 hover:border-dark-accent/40 transition-all duration-300 group"
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-4xl mb-2">😊</div>
                    <div className="text-3xl font-bold text-dark-accent mb-1">10K+</div>
                    <div className="text-sm font-semibold text-dark-muted">Happy Customers</div>
                  </motion.div>
                  <motion.div
                    className="bg-dark-primary/50 backdrop-blur-sm rounded-2xl p-6 border border-dark-accent/20 hover:border-dark-accent/40 transition-all duration-300 group"
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-4xl mb-2">⭐</div>
                    <div className="text-3xl font-bold text-dark-accent mb-1">100%</div>
                    <div className="text-sm font-semibold text-dark-muted">Satisfaction</div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* Modal */}
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-dark-primary border border-dark-accent/20 rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-dark-accent/20">
              <h3 className="text-xl font-bold text-dark-accent">About Our Coffee Journey</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-dark-muted hover:text-dark-accent transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Slider Content */}
            <div className="relative h-96 overflow-hidden">
              <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {sliderData.map((slide, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="relative h-96">
                      <img 
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h4 className="text-2xl font-bold text-white mb-2">{slide.title}</h4>
                        <p className="text-white/90 leading-relaxed">{slide.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-between p-4">
              <button
                onClick={() => setCurrentSlide(currentSlide > 0 ? currentSlide - 1 : sliderData.length - 1)}
                className="p-2 bg-dark-accent/20 rounded-full hover:bg-dark-accent/30 transition-colors"
                disabled={currentSlide === 0}
              >
                <ChevronLeft className="w-5 h-5 text-dark-accent" />
              </button>
              
              <div className="flex gap-2">
                {sliderData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      currentSlide === index ? 'bg-dark-accent' : 'bg-dark-accent/30'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => setCurrentSlide(currentSlide < sliderData.length - 1 ? currentSlide + 1 : 0)}
                className="p-2 bg-dark-accent/20 rounded-full hover:bg-dark-accent/30 transition-colors"
                disabled={currentSlide === sliderData.length - 1}
              >
                <ChevronRight className="w-5 h-5 text-dark-accent" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  )
  
}
