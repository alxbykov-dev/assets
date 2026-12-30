import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Roadmap } from "@/components/sections/Roadmap";
import { Platforms } from "@/components/sections/Platforms";
import { Ratings } from "@/components/sections/Ratings";
import { Offshore } from "@/components/sections/Offshore";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Roadmap />
        <Platforms />
        <Ratings />
        <Offshore />
      </main>
      <Footer />
    </div>
  );
}
