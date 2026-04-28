import Header from '@/components/Header'
import Hero from '@/components/Hero'
import PremiumSlider from '@/components/PremiumSlider'
import ProductGrid from '@/components/ProductGrid'
import SplitScreenBanner from '@/components/SplitScreenBanner'
import NewArrivals from '@/components/NewArrivals'
import PromotionalBanner from '@/components/PromotionalBanner'
import OurStory from '@/components/OurStory'
import Testimonials from '@/components/Testimonials'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <PremiumSlider />
        <ProductGrid />
        <SplitScreenBanner />
        <NewArrivals />
        {/* <PromotionalBanner /> */}
        <OurStory />
        {/* <Testimonials /> */}
      </main>
      <Footer />
    </div>
  );
}
