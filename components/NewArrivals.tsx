'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ProductCard from './ui/ProductCard'
import SectionTitle from './ui/SectionTitle'

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  description?: string
  badge?: string
  image: string
}

const newArrivals: Product[] = [
  {
    id: 9,
    name: "Ethiopian Yirgacheffe",
    price: 32.99,
    originalPrice: 36.99,
    rating: 4.9,
    reviews: 89,
    description: "Bright, floral notes with hints of lemon and blueberry",
    badge: "New",
    image: "/img/original.webp"
  },
  {
    id: 10,
    name: "Costa Rica Tarrazú",
    price: 29.99,
    rating: 4.8,
    reviews: 67,
    description: "Rich chocolate and nutty flavors with citrus undertones",
    badge: "New",
    image: "/img/french.webp"
  },
  {
    id: 11,
    name: "Jamaican Blue Mountain",
    price: 45.99,
    rating: 5.0,
    reviews: 123,
    description: "Exceptionally smooth with mild sweetness and complex flavor",
    badge: "Limited",
    image: "/img/original.webp"
  },
  {
    id: 12,
    name: "Colombian Supremo",
    price: 28.99,
    rating: 4.7,
    reviews: 95,
    description: "Well-balanced with caramel sweetness and nutty undertones",
    badge: "New",
    image: "/img/french.webp"
  }
]

export default function NewArrivals() {
  return (
    <section className=" bg-dark-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionTitle
          title="New Arrivals"
          subtitle="Discover our latest premium coffee selections from around the world, freshly roasted and ready to elevate your coffee experience."
          accentWord="New"
        />

        {/* Product Grid - Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {newArrivals.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ProductCard
                id={product.id}
                name={product.name}
                price={product.price}
                originalPrice={product.originalPrice}
                rating={product.rating}
                reviews={product.reviews}
                description={product.description}
                badge={product.badge}
                image={product.image}
              />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="border border-dark-accent text-dark-accent px-8 py-3 rounded-full font-semibold font-poppins hover:bg-dark-accent hover:text-dark-primary transition-all duration-300 flex items-center gap-2 mx-auto group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All New Arrivals
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
