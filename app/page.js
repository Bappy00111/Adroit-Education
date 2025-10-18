import AcceleratingProdigiesSection from './components/AcceleratingProdigiesSection'
import AccProdigiesSection from './components/AccProdigiesSection'
import Adroit from './components/Adroit'
import ExperienceLifetimeSection from './components/ExperienceLifetimeSection'
import FeatureSection from './components/FeatureSection'
import FinestAcceptances from './components/FinestAcceptances'
import Footer from './components/Footer'
import GuidingStudentsSection from './components/GuidingStudentsSection'
import HeroSection from './components/HeroSection'
import HomeBlogSection from './components/HomeBlogSection'
import Navbar from './components/Navbar'
import SocialMediaSection from './components/SocialMediaSection'
import StudentCarousel from './components/StudentCarousel'
import SubscribeSection from './components/SubscribeSection'

export default function Home() {
  return (
    <div className="bg-[#f7f7f7] ">
      <Navbar />
      <HeroSection />
      <StudentCarousel />
      <AccProdigiesSection />
      <Adroit />
      <GuidingStudentsSection />
      <FeatureSection />
      <ExperienceLifetimeSection />
      <FinestAcceptances />
      <HomeBlogSection />
      <SocialMediaSection />
      <SubscribeSection />
      <Footer />
    </div>
  )
}
