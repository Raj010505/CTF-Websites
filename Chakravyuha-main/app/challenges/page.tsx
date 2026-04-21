import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Challenges from "@/components/Challenges";
import ScrollProgress from "@/components/ScrollProgress";
import Particles from "@/components/Particles";

export const metadata = {
  title: "Challenges | Chakravyuha 2.0",
  description: "CTF Challenges for Chakravyuha 2.0",
};

export default function ChallengesPage() {
  return (
    <main style={{ background: 'var(--mc-deep)', minHeight: '100vh' }}>
      <ScrollProgress />
      <Navbar />
      
      {/* Background Particles (optional, matches home page) */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, opacity: 0.4 }}>
        <Particles />
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Challenges />
      </div>

      <Footer />
    </main>
  );
}
