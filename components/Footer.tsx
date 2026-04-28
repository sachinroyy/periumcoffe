'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, ArrowUp, MessageCircle, Video, Camera } from 'lucide-react'

export default function Footer() {
  const companyLinks = [
    { name: 'About Us', href: '#' },
    { name: 'Our Story', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Press', href: '#' },
  ]

  const shopLinks = [
    { name: 'Roasted Coffee', href: '#' },
    { name: 'Cold Brew', href: '#' },
    { name: 'Coffee Bags', href: '#' },
    { name: 'Equipment', href: '#' },
  ]

  const supportLinks = [
    { name: 'Contact Us', href: '#' },
    { name: 'Shipping Info', href: '#' },
    { name: 'Returns', href: '#' },
    { name: 'FAQ', href: '#' },
  ]

  const socialLinks = [
    { icon: MessageCircle, href: '#', label: 'MessageCircle' },
    { icon: MessageCircle, href: '#', label: 'MessageCircle' },
    { icon: Camera, href: '#', label: 'Camera' },
    { icon: Video, href: '#', label: 'Video' },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gradient-to-br from-[#FEF5E6] via-[#E6C7A8] to-[#D2691E] border-t border-[#8B4513]/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Column */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-poppins font-bold text-[#8B4513] mb-4">
                PREMIUM COFFEE
              </h3>
              <p className="text-[#2C1810] mb-6 leading-relaxed">
                Discover the finest hand-roasted coffee beans sourced from around the world. 
                Every cup tells a story of craftsmanship and passion.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-[#8B4513]/20 border border-[#D2691E]/30 rounded-full flex items-center justify-center text-[#8B4513] hover:text-[#D2691E] hover:border-[#D2691E] transition-all duration-300"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Company Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold font-poppins mb-4 text-[#8B4513]">Company</h4>
              <ul className="space-y-2">
                {companyLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05, duration: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={link.href}
                      className="text-[#2C1810] hover:text-[#8B4513] transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Shop Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold font-poppins mb-4 text-[#8B4513]">Shop</h4>
              <ul className="space-y-2">
                {shopLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.05, duration: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={link.href}
                      className="text-[#2C1810] hover:text-[#8B4513] transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold font-poppins mb-4 text-[#8B4513]">Contact Us</h4>
              <div className="space-y-3">
                <motion.div
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  viewport={{ once: true }}
                >
                  <MapPin className="w-5 h-5 text-[#8B4513] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[#2C1810] text-sm leading-relaxed">
                      Premium Coffee Pvt Ltd.<br />
                      8/9 Milestone, GT Road, Sahibabad,<br />
                      Mohan Nagar, Ghaziabad<br />
                      Uttar Pradesh - 201007 India
                    </p>
                  </div>
                </motion.div>
                
                <motion.div
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.3 }}
                  viewport={{ once: true }}
                >
                  <Mail className="w-5 h-5 text-[#8B4513] flex-shrink-0" />
                  <a
                    href="mailto:info@premiumcoffee.com"
                    className="text-[#2C1810] hover:text-[#8B4513] transition-colors duration-200 text-sm"
                  >
                    info@premiumcoffee.com
                  </a>
                </motion.div>
                
                <motion.div
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 0.3 }}
                  viewport={{ once: true }}
                >
                  <Phone className="w-5 h-5 text-[#8B4513] flex-shrink-0" />
                  <a
                    href="tel:+919876543210"
                    className="text-[#2C1810] hover:text-[#8B4513] transition-colors duration-200 text-sm"
                  >
                    +91 98765 43210
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          className="py-8 border-t border-dark-accent/20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-semibold font-poppins mb-4">
              Subscribe to Our Newsletter
            </h4>
            <p className="text-dark-muted mb-6">
              Get the latest updates on new products and exclusive offers
            </p>
            <motion.div
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-dark-primary/50 border border-dark-accent/20 rounded-full text-dark-text placeholder-dark-muted focus:outline-none focus:border-dark-accent transition-colors"
              />
              <motion.button
                className="bg-dark-accent text-dark-primary px-6 py-3 rounded-full font-semibold hover:bg-dark-accent/90 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-dark-accent/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p
              className="text-dark-muted text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              © 2024 Premium Coffee. All rights reserved.
            </motion.p>
            
            <motion.div
              className="flex gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <a href="#" className="text-dark-muted hover:text-dark-accent transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-dark-muted hover:text-dark-accent transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-dark-muted hover:text-dark-accent transition-colors text-sm">
                Cookie Policy
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-dark-accent text-dark-primary rounded-full flex items-center justify-center shadow-lg hover:bg-dark-accent/90 transition-colors z-40"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  )
}
