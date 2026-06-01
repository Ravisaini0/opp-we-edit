import Navbar from '../components/website/Navbar'
import HeroSection from '../components/website/HeroSection'
import ServicesSection from '../components/website/ServicesSection'
import PortfolioSection from '../components/website/PortfolioSection'
import ReelsSection from '../components/website/ReelsSection'
import StatsSection from '../components/website/StatsSection'
import TestimonialsSection from '../components/website/TestimonialsSection'
import AboutSection from '../components/website/AboutSection'
import ContactSection from '../components/website/ContactSection'
import Footer from '../components/website/Footer'
import WhatsAppButton from '../components/common/WhatsAppButton'
import { Helmet } from 'react-helmet-async'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>OOPS! WE-EDIT | Creative Design & Editing Studio - Jaipur</title>
        <meta name="description" content="OOPS! WE-EDIT - Premium Creative Design & Editing Studio in Jaipur. Specializing in Video Editing, Graphic Design, Reels, Thumbnails & Content Creation." />
        <meta name="keywords" content="video editing jaipur, graphic design jaipur, reel editing, thumbnail design, content creation studio" />
        <meta property="og:title" content="OOPS! WE-EDIT - Creative Design Studio" />
        <meta property="og:description" content="Turning your OOPS into WOW. Premium creative studio in Jaipur." />
      </Helmet>

      <div className="min-h-screen bg-[#0A0A0A]">
        <Navbar />
        <HeroSection />
        <ServicesSection />
        <StatsSection />
        <PortfolioSection />
        <ReelsSection />
        <TestimonialsSection />
        <AboutSection />
        <ContactSection />
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  )
}
