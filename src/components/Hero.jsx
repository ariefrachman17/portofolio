import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CV_URL, EMAIL_URL, GITHUB_URL, LINKEDIN_URL } from "../constants/links";

export default function Hero() {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // 1. Top Editorial Bar Entry
      tl.from(".hero-header", {
        y: -30,
        opacity: 0,
        duration: 0.9,
      });

      // 2. Left Manifesto Quote Stagger
      tl.from(
        ".hero-quote p",
        {
          x: -25,
          opacity: 0,
          stagger: 0.08,
          duration: 0.7,
        },
        "-=0.5"
      );

      // 3. Giant Monumental Name Curtain / Mask Reveal
      tl.from(
        ".hero-name-line",
        {
          yPercent: 120,
          opacity: 0,
          stagger: 0.15,
          duration: 1.2,
          ease: "power4.out",
        },
        "-=0.5"
      );

      // 4. Bottom CTAs & Metadata
      tl.from(
        ".hero-cta",
        {
          y: 25,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.6"
      );

      tl.from(
        ".hero-meta",
        {
          y: 20,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.7"
      );

      // 5. 4-Column Noir Capabilities Strip Stagger
      tl.from(
        ".capability-card",
        {
          y: 35,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.5"
      );
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full bg-[#EAE7E1] text-black overflow-hidden select-none"
    >


      {/* 2. HERO MONUMENTAL STAGE */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 pt-6 sm:pt-8 pb-10 sm:pb-16 flex flex-col justify-between min-h-[80vh] sm:min-h-[88vh]">
        
        {/* Top Left Quote / Manifesto */}
        <div className="hero-quote relative z-10 text-left space-y-1 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#1a1a1a] leading-snug max-w-xs">
          <p>REACT &amp; LARAVEL WEB DEVELOPMENT.</p>
          <p>RELIABLE TECHNICAL SUPPORT.</p>
          <p>BUILT AROUND USER NEEDS.</p>
        </div>

        {/* GIANT MONUMENTAL NAME (100% FOCUS ON ARIEF RACHMAN WITH STAGGER CURTAIN MASK REVEAL) */}
        <div className="w-full my-auto py-6 sm:py-12 md:py-14 -translate-y-3 sm:-translate-y-6 flex flex-col items-center justify-center text-center select-none">
          <div className="overflow-hidden py-1">
            <h1 className="hero-name-line font-sans font-black text-[15vw] sm:text-[14vw] md:text-[13vw] text-black tracking-[0.06em] sm:tracking-[0.16em] uppercase leading-[0.9] text-center whitespace-nowrap drop-shadow-sm will-change-transform">
              ARIEF
            </h1>
          </div>
          <div className="overflow-hidden py-1">
            <h2 className="hero-name-line font-sans font-black text-[12.5vw] sm:text-[12vw] md:text-[11vw] text-black tracking-[0.04em] sm:tracking-[0.12em] uppercase leading-[0.9] text-center whitespace-nowrap will-change-transform">
              RACHMAN
            </h2>
          </div>
        </div>

        {/* BOTTOM METADATA & CALL-TO-ACTION STRIP */}
        <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pt-4 border-t border-black/10">
          
          {/* Left: Buttons */}
          <div className="hero-cta flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="px-7 py-3 bg-black text-white font-mono text-xs uppercase tracking-widest font-bold rounded-sm hover:bg-neutral-800 transition-all duration-200 shadow-md active:scale-95"
            >
              EXPLORE WORKS
            </a>
            <a
              href={EMAIL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 font-mono text-xs uppercase tracking-widest font-bold text-black hover:opacity-70 transition-opacity flex items-center gap-2 group"
            >
              <span>GET IN TOUCH</span>
              <span className="text-[10px] group-hover:translate-x-1 transition-transform">▶</span>
            </a>
          </div>

          {/* Right: Technical Identification Block */}
          <div className="hero-meta text-left sm:text-right font-mono text-xs tracking-wider text-[#1a1a1a] space-y-1">
            <p className="font-bold text-[11px] uppercase tracking-widest text-black">
              Fullstack Developer &amp; IT Support
            </p>
            <p className="text-neutral-600 text-[11px]">
              EST. 2022 — 2026
            </p>
            <div className="w-10 h-2px bg-black sm:ml-auto mt-1" />
          </div>

        </div>

      </div>

      {/* 3. NOIR TRANSITION: 4-COLUMN CAPABILITY STRIP (Exact Mafia 4-Feature Bar) */}
      <div id="capabilities" className="w-full bg-black text-white border-t border-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          
          {/* Column 01: React */}
          <div className="capability-card p-7 sm:p-8 space-y-3 hover:bg-darkgrey transition-colors group">
            <div className="flex items-center gap-2.5 text-white">
              <i className="fa-brands fa-react text-xl"></i>
              <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                ENGINE 01
              </span>
            </div>
            <h3 className="font-sans font-bold text-sm tracking-wider uppercase text-white group-hover:text-neutral-300 transition-colors">
              REACT DEVELOPMENT
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Responsive interfaces and interactive web applications built with React.
            </p>
            <a
              href="#projects"
              className="font-mono text-[10px] tracking-widest text-slate-300 group-hover:text-white uppercase flex items-center gap-1.5 pt-2"
            >
              <span>EXPLORE STACK</span>
              <span>→</span>
            </a>
          </div>

          {/* Column 02: Laravel */}
          <div className="capability-card p-7 sm:p-8 space-y-3 hover:bg-darkgrey transition-colors group">
            <div className="flex items-center gap-2.5 text-laravel-primary">
              <i className="fa-brands fa-laravel text-xl"></i>
              <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                ENGINE 02
              </span>
            </div>
            <h3 className="font-sans font-bold text-sm tracking-wider uppercase text-white group-hover:text-laravel-primary transition-colors">
              LARAVEL DEVELOPMENT
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Backend and web application development using the Laravel framework.
            </p>
            <a
              href="#projects"
              className="font-mono text-[10px] tracking-widest text-slate-300 group-hover:text-white uppercase flex items-center gap-1.5 pt-2"
            >
              <span>EXPLORE STACK</span>
              <span>→</span>
            </a>
          </div>

          {/* Column 03: IT Support */}
          <div className="capability-card p-7 sm:p-8 space-y-3 hover:bg-darkgrey transition-colors group">
            <div className="flex items-center gap-2.5 text-emerald-400">
              <i className="fa-solid fa-screwdriver-wrench text-xl"></i>
              <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                ENGINE 03
              </span>
            </div>
            <h3 className="font-sans font-bold text-sm tracking-wider uppercase text-white group-hover:text-emerald-400 transition-colors">
              IT SUPPORT
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              User assistance, technical troubleshooting, and day-to-day IT operations.
            </p>
            <a
              href="#projects"
              className="font-mono text-[10px] tracking-widest text-slate-300 group-hover:text-white uppercase flex items-center gap-1.5 pt-2"
            >
              <span>EXPLORE STACK</span>
              <span>→</span>
            </a>
          </div>

          {/* Column 04: Technical Support */}
          <div className="capability-card p-7 sm:p-8 space-y-3 hover:bg-darkgrey transition-colors group">
            <div className="flex items-center gap-2.5 text-sky-400">
              <i className="fa-solid fa-network-wired text-lg"></i>
              <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                ENGINE 04
              </span>
            </div>
            <h3 className="font-sans font-bold text-sm tracking-wider uppercase text-white group-hover:text-sky-400 transition-colors">
              TECHNICAL SUPPORT
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Hardware and software setup, maintenance, and network troubleshooting.
            </p>
            <a
              href="#projects"
              className="font-mono text-[10px] tracking-widest text-slate-300 group-hover:text-white uppercase flex items-center gap-1.5 pt-2"
            >
              <span>EXPLORE STACK</span>
              <span>→</span>
            </a>
          </div>

        </div>
      </div>

    </section>
  );
}
