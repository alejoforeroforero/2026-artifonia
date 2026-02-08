import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { StatsGrid } from "@/components/sections/stats-grid";
import { Projects } from "@/components/sections/projects";
import { Mission } from "@/components/sections/mission";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsGrid />
        <Projects />
        <Mission />
      </main>
      <Footer />
    </>
  );
}
