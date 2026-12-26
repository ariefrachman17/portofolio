import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StoryManifesto from "./components/StoryManifesto";
import TechnicalStandards from "./components/TechnicalStandards";
import LogoWall from "./components/LogoWall";
import Projects from "./components/Projects";
import ExperienceTimeline from "./components/ExperienceTimeline";
import Certificate from "./components/Certificate";
import Footer from "./components/Footer";
import { SpeedInsights } from "@vercel/speed-insights/react";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const handleRefresh = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("load", handleRefresh);
    window.addEventListener("resize", handleRefresh);

    const timer1 = setTimeout(handleRefresh, 300);
    const timer2 = setTimeout(handleRefresh, 800);
    const timer3 = setTimeout(handleRefresh, 1500);

    return () => {
      window.removeEventListener("load", handleRefresh);
      window.removeEventListener("resize", handleRefresh);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);
  return (
    <div id="home" className="bg-obsidian text-[#ededed] min-h-screen selection:bg-obsidian selection:text-white relative overflow-x-clip">
      
      <Header />

      {/* 1. FLOATING MINIMALIST NAVBAR (Fades in when scrolling past Hero) */}
      <Navbar />

      {/* 2. MONUMENTAL HERO SECTION (Exact Mafia 1:1 Layout & Colors) */}
      {/* Contains Ivory Stage + Flush Editorial Top Bar + Wide Typography + Standing Cutout + 4-Column Noir Capabilities Strip */}
      {/* <Hero /> */}

      {/* 3. THE MANIFESTO SECTION (Exact Mafia "THE STORY" 1:1 Layout) */}
      <StoryManifesto />

      {/* 4. TECHNICAL ASSURANCE STRIP (Exact Mafia 5-Item Horizontal Utility Bar) */}
      <TechnicalStandards />

      {/* 5. DEEP NOIR TECHNICAL PORTFOLIO STAGE */}
      <main className="flex flex-col pt-16">
        {/* Continuous Tech Stack Marquee Ticker */}
        <div className="w-full border-y border-white/6 bg-[#0c0c0c]/80 py-6 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
            <LogoWall />
          </div>
        </div>

        {/* 6. PROJECTS */}
        <section className="w-full bg-[#17131f] py-10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
            <Projects />
          </div>
        </section>

        {/* 7. CAREER CHRONOLOGY (Sharp Noir Ledger Cards) */}
        <section className="w-full bg-[#0d0d0d] py-10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
            <ExperienceTimeline />
          </div>
        </section>

        {/* 8. CERTIFICATES & AWARDS (Sharp Noir Ledger Cards) */}
        <section className="w-full bg-[#17131f] py-10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
            <Certificate />
          </div>
        </section>

      </main>

      {/* 8. EDITORIAL 5-COLUMN DIRECTORY FOOTER (Exact Mafia Bottom Footer) */}
      <Footer />

      {/* Vercel Speed Insights */}
      <SpeedInsights />
    </div>
  );
}
