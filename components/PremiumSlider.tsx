'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const slidesData = [
  {
    id: 1,
    title: "Artisan Coffee",
    subtitle: "Hand-Roasted Perfection",
    image: "/img/slider01.webp"
  },
  {
    id: 2,
    title: "Single Origin",
    subtitle: "Pure Coffee Excellence", 
    image: "/img/slider02.webp"
  },
  {
    id: 3,
    title: "Cold Brew",
    subtitle: "Smooth & Refreshing",
    image: "/img/slider03.webp"
  },
  {
    id: 4,
    title: "Coffee Equipment",
    subtitle: "Professional Brewing Tools",
    image: "/img/slider04.webp"
  }
]

export default function PremiumSlider() {
  return (
    <section className="py-16 z-10 ">
      <div className="">
        {/* <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12">
          Featured <span className="text-yellow-600">Collections</span>
        </h2> */}

        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-[90%] mx-auto rounded-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-xl"></div>
            <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl">
              <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            pagination={{
              el: '.swiper-pagination',
              clickable: true,
            }}
            loop={true}
            className="premium-swiper"
          >
            {slidesData.map((slide, index) => (
              <SwiperSlide key={slide.id}>
                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="relative w-full rounded-2xl overflow-hidden"
                >
                  <img 
                    src={slide.image}
                    className="w-full h-full object-cover "
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="absolute bottom-0 left-0 right-0 p-8"
                  >
                    {/* <div className="text-center text-white">
                      <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 drop-shadow-lg">
                        {slide.title}
                      </h3>
                      <p className="text-lg sm:text-xl opacity-90 drop-shadow">
                        {slide.subtitle}
                      </p>
                    </div> */}
                  </motion.div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="swiper-button-prev absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 z-10"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="swiper-button-next absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 z-10"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </motion.button>
          <div className="swiper-pagination !bottom-4" />
            </div>
          </motion.div>
      </div>

      <style jsx>{`
        .premium-swiper .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: rgba(255, 255, 255, 0.5);
          opacity: 1;
          transition: all 0.3s ease;
        }
        
        .premium-swiper .swiper-pagination-bullet-active {
          background: #ffffff;
          transform: scale(1.2);
        }
      `}</style>
    </section>
  )
}
