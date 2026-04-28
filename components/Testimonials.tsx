"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      text: "Great coffee. Loved the gifting by my friend for a special Diwali hamper. Coffee has an intoxicating aroma and hits all the right spots. Great stuff, keep going and look forward for some new brews by you guys! Keep it up",
      rating: 5
    },
    {
      text: "Amazing quality and exceptional service. The coffee has such a rich flavor profile that I've never experienced before. Definitely worth every penny!",
      rating: 5
    },
    {
      text: "Best coffee I've ever had! The aroma alone is worth waking up for. Love the variety and the attention to detail in every batch.",
      rating: 5
    }
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="bg-gray-100 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Find us in your City Section */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <img 
              src="/img/hero01.webp" 
              alt="City Skyline" 
              className="mx-auto w-full max-w-4xl rounded-lg"
            />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-dark-primary mb-4 font-poppins">
            Find us in your City
          </h2>
        </div>

        {/* WHAT PEOPLE SAY Section */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-primary mb-2 font-poppins">
            WHAT PEOPLE SAY
          </h2>
          <p className="text-xl text-dark-accent mb-12 font-poppins">About Us</p>

          {/* Testimonial Carousel */}
          <div className="max-w-4xl mx-auto">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-light-primary rounded-2xl p-8 md:p-12 shadow-lg mb-8"
            >
              <p className="text-lg md:text-xl text-dark-text leading-relaxed mb-8 font-poppins">
                "{testimonials[currentTestimonial].text}"
              </p>

              {/* Star Rating */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, index) => (
                  <svg
                    key={index}
                    className="w-6 h-6 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
            </motion.div>

            {/* Navigation Buttons */}
            <div className="flex justify-center items-center gap-8">
              <button
                onClick={prevTestimonial}
                className="p-3 bg-dark-accent text-light-primary rounded-full hover:bg-dark-accent/80 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Dots Indicator */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      currentTestimonial === index ? 'bg-dark-accent' : 'bg-light-muted'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-3 bg-dark-accent text-light-primary rounded-full hover:bg-dark-accent/80 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
