'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Star, Plus } from 'lucide-react'
import Image from 'next/image'

interface ProductCardProps {
  id: number
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  description?: string
  badge?: string
  image?: string
  className?: string
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  rating,
  reviews,
  description,
  badge,
  image,
  className = ""
}: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const toggleLike = () => {
    setIsLiked(!isLiked)
  }

  return (
    <motion.div
      className={`group relative ${className}`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative bg-dark-primary/50 backdrop-blur-sm border border-dark-accent/20 rounded-2xl overflow-hidden hover:border-dark-accent/40 transition-all duration-300 hover:shadow-2xl hover:shadow-dark-accent/20">
        {/* Badge */}
        {badge && (
          <motion.div
            className="absolute top-4 left-4 z-10 bg-dark-accent text-dark-primary px-3 py-1 rounded-full text-xs font-semibold"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            {badge}
          </motion.div>
        )}

        {/* Like Button */}
        <motion.button
          className="absolute top-4 right-4 z-10 p-2 bg-dark-primary/80 backdrop-blur-sm rounded-full"
          onClick={toggleLike}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isLiked
                ? 'fill-red-500 text-red-500'
                : 'text-dark-muted hover:text-red-500'
            }`}
          />
        </motion.button>

        {/* Product Image */}
        <div className="relative h-64 bg-dark-secondary/30 overflow-hidden pt-85">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-dark-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">☕</span>
                </div>
                <p className="text-sm text-dark-muted">Premium Coffee</p>
              </div>
            </div>
          )}
          
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-primary/20" />
          
          {/* Quick Add Button */}
          <motion.div
            className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              y: isHovered ? 0 : 20,
            }}
            transition={{ duration: 0.3 }}
          >
            <motion.button
              className="bg-dark-accent text-dark-primary px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-4 h-4" />
              Quick Add
            </motion.button>
          </motion.div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          <h3 className="text-lg font-semibold font-poppins mb-2 group-hover:text-dark-accent transition-colors">
            {name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(rating)
                      ? 'fill-dark-accent text-dark-accent'
                      : 'text-dark-muted'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-dark-muted">
              {rating} ({reviews})
            </span>
          </div>

          {description && (
            <p className="text-sm text-dark-muted mb-4 line-clamp-2">
              {description}
            </p>
          )}

          {/* Price and Add to Cart */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-dark-accent">
                  ${price}
                </span>
                {originalPrice && (
                  <span className="text-sm text-dark-muted line-through">
                    ${originalPrice}
                  </span>
                )}
              </div>
            </div>
            
            <motion.button
              className="p-2 bg-dark-accent text-dark-primary rounded-full shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
