import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import WhyChoose from "./components/WhyChoose";
import Courses3D from "./components/Courses3D";
import AboutCinematic from "./components/AboutCinematic";
import ExpertTrainers from "./components/ExpertTrainers";
import CentreSection from "./components/CentreSection";
import PlacementSection from "./components/PlacementSection";
import SuccessStories from "./components/SuccessStories";
import EnquiryForm from "./components/EnquiryForm";
import DirectionsSection from "./components/DirectionsSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-[#0a0a1a] text-white">
      <Navbar />
      <HeroSection />
      <WhyChoose />
      <Courses3D />
      <AboutCinematic />
      <ExpertTrainers />
      <CentreSection />
      <PlacementSection />
      <SuccessStories />
      <EnquiryForm />
      <DirectionsSection />
      <Footer />
    </div>
  );
}
