import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import MissionSection from "@/components/mission-section"
import ExperienceSection from "@/components/experience-section"
import AchievementsSection from "@/components/achievements-section"
import ServicesSection from "@/components/services-section"
import SpeakingSection from "@/components/speaking-section"
import SocialSection from "@/components/social-section"
import Footer from "@/components/footer"
import ScrollProgress from "@/components/scroll-progress"

export default function Home() {
  return (
    <main className="site relative bg-paper text-ink">
      <ScrollProgress />
      <Header />
      <HeroSection />
      <div className="relative z-10">
        <SpeakingSection />
        <MissionSection />
        <ExperienceSection />
        <AchievementsSection />
        <ServicesSection />
        <SocialSection />
        <Footer />
      </div>
    </main>
  )
}
