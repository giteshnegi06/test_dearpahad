import AnnouncementBar from "@/components/AnnouncementBar";
import CategorySection from "@/components/CategorySection";
import FaqSection from "@/components/FaqSection";
import FarmersSection from "@/components/FarmersSection";
import Footer from "@/components/Footer";
import HarvestBanner from "@/components/HarvestBanner";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PurestPicks from "@/components/PurestPicks";
import WhyUs from "@/components/WhyUs";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar overlay />
      <main>
        <Hero />
        <CategorySection />
        <PurestPicks />
        <WhyUs />
        <FarmersSection />
        <HarvestBanner />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
