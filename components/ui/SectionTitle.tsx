'use client'

import { motion } from 'framer-motion'

interface SectionTitleProps {
  title: string
  subtitle?: string
  accentWord?: string
  className?: string
}

export default function SectionTitle({
  title,
  subtitle,
  accentWord,
  className = ""
}: SectionTitleProps) {
  return (
    <motion.div
      className={`text-center mb-16 ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold mb-4">
        {title.split(' ').map((word, index) => (
          <span key={index}>
            {word === accentWord ? (
              <span className="text-dark-accent">{word}</span>
            ) : (
              word
            )}
            {index < title.split(' ').length - 1 && ' '}
          </span>
        ))}
      </h2>
      {subtitle && (
        <p className="text-lg text-dark-muted max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
