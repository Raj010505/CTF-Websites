import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Schedule from "@/components/Schedule";
import Registration from "@/components/Registration";
import Organizers from "@/components/Organizers";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  return (
    <main>
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <div className="section-divider" />
      <Organizers />
      <div className="section-divider" />
      <Schedule />
      <div className="section-divider" />
      {/* <Registration /> */}
      <div className="section-divider" />
      <Footer />
    </main>
  );
}
