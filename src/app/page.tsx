import ScrollExperience from "@/components/ScrollExperience";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Expertise from "@/components/Expertise";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-theme-page text-theme-copy flex flex-col selection:bg-blue-600/30 selection:text-theme-accent-soft">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[2000] focus:rounded-lg focus:bg-theme-card focus:p-3 focus:text-theme-ink">Skip to content</a>
      {/* 1. Navigation */}
      <Navbar />
      <ScrollExperience />

      {/* Main Content Sections */}
      <main id="main-content" className="flex-1 w-full">
        {/* 2. Hero */}
        <Hero />

        {/* 3. About Me */}
        <About />

        {/* 4. Professional Experience */}
        <Experience />

        {/* 5. Expertise */}
        <Expertise />

        {/* 6. Services & Technology Exposure */}
        <Services />

        {/* 7. Industries & Markets */}
        <Industries />

        {/* 8. Featured Projects */}
        <Projects />

        {/* 9. Education */}
        <Education />

        {/* 10. Contact */}
        <Contact />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}
