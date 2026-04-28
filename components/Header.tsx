'use client'

import { useState, useEffect } from 'react'
import { Menu, X, ShoppingCart, Search, User } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import AnnouncementBar from './AnnouncementBar'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { 
      name: 'ROASTED COFFEE', 
      href: '#',
      dropdown: [
        { name: 'Light Roast', href: '#' },
        { name: 'Medium Roast', href: '#' },
        { name: 'Dark Roast', href: '#' },
        { name: 'Espresso Roast', href: '#' },
        { name: 'French Roast', href: '#' },
      ]
    },
    { 
      name: 'COLD BREW', 
      href: '#',
      dropdown: [
        { name: 'Classic Cold Brew', href: '#' },
        { name: 'Nitro Cold Brew', href: '#' },
        { name: 'Vanilla Cold Brew', href: '#' },
        { name: 'Caramel Cold Brew', href: '#' },
        { name: 'Mocha Cold Brew', href: '#' },
      ]
    },
    { 
      name: 'CAPSULES', 
      href: '#',
      dropdown: [
        { name: 'Espresso Capsules', href: '#' },
        { name: 'Lungo Capsules', href: '#' },
        { name: 'Ristretto Capsules', href: '#' },
        { name: 'Decaf Capsules', href: '#' },
        { name: 'Flavored Capsules', href: '#' },
      ]
    },
    { 
      name: 'COFFEE BAGS', 
      href: '#',
      dropdown: [
        { name: 'Whole Bean Bags', href: '#' },
        { name: 'Ground Coffee Bags', href: '#' },
        { name: 'Single Serve Bags', href: '#' },
        { name: 'Subscription Bags', href: '#' },
        { name: 'Gift Bags', href: '#' },
      ]
    },
    { 
      name: 'ON-THE-GO-CUPS', 
      href: '#',
      dropdown: [
        { name: 'Iced Coffee Cups', href: '#' },
        { name: 'Hot Coffee Cups', href: '#' },
        { name: 'Travel Mugs', href: '#' },
        { name: 'Disposable Cups', href: '#' },
        { name: 'Reusable Cups', href: '#' },
      ]
    },
    { 
      name: 'EQUIPMENT', 
      href: '#',
      dropdown: [
        { name: 'Coffee Makers', href: '#' },
        { name: 'Espresso Machines', href: '#' },
        { name: 'Grinders', href: '#' },
        { name: 'French Press', href: '#' },
        { name: 'Accessories', href: '#' },
      ]
    },
    { 
      name: 'CREATIVE SPACE', 
      href: '#',
      dropdown: [
        { name: 'Coffee Recipes', href: '#' },
        { name: 'Brewing Guides', href: '#' },
        { name: 'Coffee Art', href: '#' },
        { name: 'Community', href: '#' },
        { name: 'Blog', href: '#' },
      ]
    },
  ]

  return (
    <>
      <motion.header
        className={`relative top-2 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FEF5E6]/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.div
              className="flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <h1 className="text-2xl lg:text-2xl font-poppins font-bold text-[#8B4513]">
                PREMIUM COFFEE
              </h1>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item, index) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <motion.button
                    className="text-[#8B4513] hover:text-[#D2691E] transition-colors duration-200 text-sm font-normal flex items-center gap-1"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -2 }}
                  >
                    {item.name}
                    {item.dropdown && (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </motion.button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {activeDropdown === item.name && item.dropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-64 bg-[#FEF5E6]/95 backdrop-blur-md border border-[#D2691E]/20 rounded-xl shadow-xl z-50"
                      >
                        <div className="py-2">
                          {item.dropdown.map((dropdownItem, dropdownIndex) => (
                            <motion.a
                              key={dropdownItem.name}
                              href={dropdownItem.href}
                              className="block px-4 py-3 text-[#8B4513] hover:bg-[#D2691E]/10 hover:text-[#D2691E] transition-colors duration-200 text-sm"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: dropdownIndex * 0.05, duration: 0.2 }}
                            >
                              {dropdownItem.name}
                            </motion.a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Action Icons */}
            <div className="flex items-center space-x-4">
              <motion.button
                className="p-2 text-[#8B4513] hover:text-[#D2691E] transition-colors duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Search className="w-5 h-5" />
              </motion.button>
              <motion.button
                className="p-2 text-[#8B4513] hover:text-[#D2691E] transition-colors duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <User className="w-5 h-5" />
              </motion.button>
              <motion.button
                className="p-2 text-[#8B4513] hover:text-[#D2691E] transition-colors duration-200 relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#D2691E] to-[#8B4513] text-[#FEF5E6] text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                className="lg:hidden p-2 text-[#FEF5E6]"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                className="lg:hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="px-2 pt-2 pb-3 space-y-1 bg-dark-secondary/95 backdrop-blur-md rounded-lg mt-2">
                  {menuItems.map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      className="block px-3 py-2 text-[#8B4513] hover:text-[#D2691E] hover:bg-[#FEF5E6]/30 rounded-md transition-all duration-200"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>
      
      {/* Announcement Bar */}
      <AnnouncementBar />
    </>
  )
}
