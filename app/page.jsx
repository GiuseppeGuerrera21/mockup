import Navbar from "./components/Navbar";
import HeroSection from "./pages/HeroSec";
import AboutUs from "./pages/AboutUs";
import TeamSection from "./pages/TeamSection";
import CallToAction from "./pages/CallToAction";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <AboutUs />
      <TeamSection />
      <CallToAction />
      <Footer />
    </>
  );
}
