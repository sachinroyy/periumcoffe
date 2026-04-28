'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Star, Plus } from 'lucide-react'
import Image from 'next/image'

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  description: string
  badge?: string
  isBestSeller?: boolean
  image: string
}

const products: Product[] = [
  {
    id: 1,
    name: "Original Custom Roast",
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.8,
    reviews: 234,
    description: "Medium roast with notes of chocolate",
    badge: "Best Seller",
    isBestSeller: true,
    image: "/img/original.webp"
  },
  {
    id: 2,
    name: "Trial Pack (100g)",
    price: 12.99,
    rating: 4.6,
    reviews: 156,
    description: "Perfect sampler of our signature blends",
    badge: "Popular",
    isBestSeller: true,
    image: "/img/cohoma.webp"
  },
  {
    id: 3,
    name: "Original Bold",
    price: 26.99,
    rating: 4.9,
    reviews: 312,
    description: "Dark roast with rich, intense flavor profile",
    badge: "Premium",
    isBestSeller: true,
    image: "/img/original.webp"
  },
  {
    id: 4,
    name: "French Vanilla Cold Brew",
    price: 22.99,
    originalPrice: 25.99,
    rating: 4.7,
    reviews: 189,
    description: "Smooth cold brew with vanilla notes",
    badge: "Limited",
    isBestSeller: true,
    image: "/img/french.webp"
  }
]

export default function ProductGrid() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const [likedProducts, setLikedProducts] = useState<Set<number>>(new Set())

  const toggleLike = (productId: number) => {
    setLikedProducts(prev => {
      const newSet = new Set(prev)
      if (newSet.has(productId)) {
        newSet.delete(productId)
      } else {
        newSet.add(productId)
      }
      return newSet
    })
  }

  return (
    <section className="py-2 bg-dark-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-poppins font-bold mb-6 leading-tight">
            Best <span className="text-dark-accent">Sellers</span>
          </h2>
          <p className="text-lg text-dark-muted max-w-2xl mx-auto">
            Discover our most loved coffee blends, crafted with precision and passion for the perfect coffee experience.
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="relative bg-dark-primary/50 backdrop-blur-sm border border-dark-accent/20 rounded-2xl overflow-hidden hover:border-dark-accent/40 transition-all duration-300">
                {/* Badge */}
                {product.badge && (
                  <motion.div
                    className="absolute top-4 left-4 z-10 bg-dark-accent text-dark-primary px-3 py-1 rounded-full text-xs font-semibold"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    {product.badge}
                  </motion.div>
                )}

                {/* Like Button */}
                <motion.button
                  className="absolute top-4 right-4 z-10 p-2 bg-dark-primary/80 backdrop-blur-sm rounded-full"
                  onClick={() => toggleLike(product.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      likedProducts.has(product.id)
                        ? 'fill-red-500 text-red-500'
                        : 'text-dark-muted hover:text-red-500'
                    }`}
                  />
                </motion.button>

                {/* Product Image */}
                <div className="relative h-64 bg-dark-secondary/30 overflow-hidden pt-80">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-primary/20" />
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  
                  {/* Quick Add Button */}
                  <motion.div
                    className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: hoveredProduct === product.id ? 1 : 0,
                      y: hoveredProduct === product.id ? 0 : 20,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.button
                      className="bg-dark-accent text-dark-primary px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium"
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
                    {product.name}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-dark-accent text-dark-accent'
                              : 'text-dark-muted'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-dark-muted">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  <p className="text-sm text-dark-muted mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Price and Add to Cart */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-dark-accent">
                          ${product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-dark-muted line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <motion.button
                      className="p-2 bg-dark-accent text-dark-primary rounded-full"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="border border-dark-accent text-dark-accent px-8 py-3 rounded-full font-semibold font-poppins hover:bg-dark-accent hover:text-dark-primary transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Products
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
