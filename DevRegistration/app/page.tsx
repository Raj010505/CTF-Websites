import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Domains from "@/components/Domains";
import Registration from "@/components/Registration";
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
      <Domains />
      <div className="section-divider" />
      <Registration />
      <div className="section-divider" />
      <Footer />
    </main>
  );
}
