import React from "react";
import { CV_URL, GITHUB_URL, LINKEDIN_URL } from "../constants/links";
import { scrollToSection } from "../constants/navigation";

export default function Header() {
  const handleSectionClick = (event) => {
    const targetId = event.currentTarget.getAttribute("href")?.slice(1);
    if (!targetId) return;

    event.preventDefault();
    scrollToSection(targetId);
  };

  return (
    <header className="hero-header w-full border-b border-black/10 px-4 sm:px-8 lg:px-16 py-3.5 sm:py-4 flex items-center justify-between gap-3 bg-[#EAE7E1] text-black">
            <div className="text-center">
        <a href="#home" onClick={handleSectionClick} className="inline-block group">
          <span className="font-sans font-black text-xl sm:text-3xl tracking-tight text-black block leading-none">
            RCHMN
          </span>
          <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.25em] sm:tracking-[0.3em] text-neutral-600 uppercase block mt-0.5 group-hover:text-black transition-colors">
            INFORMATICS
          </span>
        </a>
      </div>
      
      <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-mono text-[11px] font-bold tracking-widest uppercase text-neutral-800">
        <a href="#home" onClick={handleSectionClick} className="hover:text-black transition-colors">
          HOME
        </a>
        <a href="#manifesto" onClick={handleSectionClick} className="hover:text-black transition-colors">
          PROFILE
        </a>
        <a href="#capabilities" onClick={handleSectionClick} className="hover:text-black transition-colors">
          STACK
        </a>
        <a href="#projects" onClick={handleSectionClick} className="hover:text-black transition-colors">
          WORKS
        </a>
        <a href="#experience" onClick={handleSectionClick} className="hover:text-black transition-colors">
          CAREER
        </a>
        <a href="#contact" onClick={handleSectionClick} className="hover:text-black transition-colors">
          CONTACT
        </a>
      </nav>

      <div className="flex items-center gap-3 sm:gap-6 font-mono text-[11px] font-bold text-neutral-800 uppercase tracking-wider shrink-0">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-black transition-colors p-1"
          title="GitHub"
        >
          <i className="fa-brands fa-github text-sm"></i>
          <span className="hidden sm:inline">GITHUB</span>
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-black transition-colors p-1"
          title="LinkedIn"
        >
          <i className="fa-brands fa-linkedin text-sm text-[#0A66C2]"></i>
          <span className="hidden sm:inline">LINKEDIN</span>
        </a>
        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 bg-black text-white rounded-sm font-mono text-[10px] sm:text-[11px] font-bold tracking-widest uppercase transition-all duration-200 hover:bg-neutral-800 active:scale-95 shadow-sm whitespace-nowrap"
          title="Download Curriculum Vitae (CV)"
        >
          <span className="hidden sm:inline">DOWNLOAD </span>
          <span>CV</span>
          <i className="fa-solid fa-arrow-down text-[9px] transition-transform duration-200 group-hover:translate-y-0.5 text-neutral-300 group-hover:text-white"></i>
        </a>
      </div>
    </header>
  );
}
