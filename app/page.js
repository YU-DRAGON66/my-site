import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import GroupsSection from "@/components/GroupsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSlider />
        <GroupsSection />
      </main>
      <Footer />
    </>
  );
}
