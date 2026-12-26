import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const STANDARDS = [
  {
    icon: "fa-brands fa-react",
    title: "REACT DEVELOPMENT",
    desc: "Responsive interfaces and interactive web applications",
  },
  {
    icon: "fa-brands fa-laravel",
    title: "LARAVEL DEVELOPMENT",
    desc: "Web applications, backend features, and database integration",
  },
  {
    icon: "fa-solid fa-screwdriver-wrench",
    title: "IT SUPPORT",
    desc: "Technical assistance and troubleshooting for users",
  },
  {
    icon: "fa-solid fa-desktop",
    title: "DEVICE & SOFTWARE",
    desc: "Installation, configuration, and routine maintenance",
  },
  {
    icon: "fa-solid fa-network-wired",
    title: "NETWORK SUPPORT",
    desc: "Connectivity troubleshooting and network equipment setup",
  },
];

export default function TechnicalStandards() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".standard-item", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 92%",
          toggleActions: "play none none none",
          once: true,
        },
        y: 20,
        opacity: 0,
        stagger: 0.06,
        duration: 0.5,
        ease: "power2.out",
        clearProps: "all",
      });
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      id="capabilities"
      className="w-full bg-[#13111a] text-white border-y border-white/10 py-6 sm:py-8 select-none"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6 lg:gap-8">
        {STANDARDS.map((std, idx) => (
          <div
            key={idx}
            className={`standard-item flex items-start gap-3 ${
              idx === 4 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <div             className="w-8 h-8 rounded border border-white/20 flex items-center justify-center shrink-0 text-white text-sm mt-0.5">
              <i className={std.icon}></i>
            </div>
            <div className="space-y-0.5">
              <h4 className="font-mono text-[11px] font-bold tracking-wider uppercase text-white">
                {std.title}
              </h4>
              <p className="font-mono text-[10px] text-neutral-400 leading-tight">
                {std.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
