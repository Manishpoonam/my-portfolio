import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-950">
      <Hero />
      {/* Space for Tech Stack Marquee Component */}
      {/* Space for About Section Component */}
      <Projects />
      {/* Space for Experience, Certifications, Contact */}
    </div>
  );
}