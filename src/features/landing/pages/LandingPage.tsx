import Navbar from "../../../components/layout/Navbar";
import HeroSection from "../components/HeroSection";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[var(--background)]">
      <Navbar />
      <HeroSection />
    </main>
  );
}
