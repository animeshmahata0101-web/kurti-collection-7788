import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SixMoodsSection from "@/components/SixMoodsSection";
import TryTheLookSection from "@/components/TryTheLookSection";
import PickAKurtiSection from "@/components/PickAKurtiSection";
import TheRackSection from "@/components/TheRackSection";
import MuseFilmSection from "@/components/MuseFilmSection";
import MuseReelsSection from "@/components/MuseReelsSection";
import FestiveCollectionSection from "@/components/FestiveCollectionSection";
import Footer from "@/components/Footer";
import StoreOverlays from "@/components/BagDrawer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <SixMoodsSection />
        <TryTheLookSection />
        <PickAKurtiSection />
        <TheRackSection />
        <MuseFilmSection />
        <MuseReelsSection />
        <FestiveCollectionSection />
      </main>
      <Footer />
      <StoreOverlays />
    </>
  );
}
