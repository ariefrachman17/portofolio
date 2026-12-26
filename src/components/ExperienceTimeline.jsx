import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    num: "01",
    role: "Information Technology Intern",
    org: "PT. Kereta Api Indonesia Pariwisata",
    period: "Jan 2026 - Jul 2026",
    desc: "Provided daily technical support to over 50 users, configured MikroTik routers, UniFi/Ruijie access points, and Proxmox virtualization environments, and executed manual User Acceptance Testing (UAT) for the Lawang Sewu ticketing website.",
    tags: [
      "MikroTik",
      "UniFi",
      "Proxmox",
      "Ruijie",
      "UAT Testing",
    ],
  },
  {
    num: "02",
    role: "Computer Laboratory Assistant Coordinator",
    org: "Universitas Nasional",
    period: "Sep 2025 — Jul 2026",
    desc: "Led laboratory operations by providing technical troubleshooting to over 100 students and lecturers, managing equipment inventory and routine system updates, and coordinating international certification programs, workshops, and seminars.",
    tags: [
      "Windows OS",
      "Linux OS",
      "Microsoft Office",
      "Software Deployment",
    ],
  },
  {
    num: "03",
    role: "Computer Laboratory Assistant",
    org: "Universitas Nasional",
    period: "Sep 2024 – Aug 2025",
    desc: "Maintained computer laboratory readiness for academic sessions by performing hardware and software troubleshooting, OS and application installations, antivirus updates, system backups, and equipment inventory management.",
    tags: [
      "Windows OS Installation",
      "Linux OS Installation",
      "Printers",
      "Hardware Troubleshooting",
      "networking",
    ],
  },
];

export default function ExperienceTimeline() {
  const containerRef = useRef(null);
  const listRef = useRef(null);

  useGSAP(
    () => {
      // 1. Garis jalur terisi mengikuti scroll
      gsap.fromTo(
        ".timeline-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 65%",
            end: "bottom 65%",
            scrub: true,
          },
        },
      );

      // 2. Tiap item muncul + node menyala saat dilewati garis
      gsap.utils.toArray(".career-card-wrapper").forEach((item) => {
        const node = item.querySelector(".timeline-node");

        gsap.from(item.querySelector(".career-card"), {
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
          y: 30,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "opacity,y",
        });

        gsap.from(node, {
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
          scale: 0,
          duration: 0.5,
          ease: "back.out(2)",
          clearProps: "scale",
        });

        ScrollTrigger.create({
          trigger: item,
          start: "top 65%",
          onEnter: () =>
            gsap.to(node, {
              backgroundColor: "#ffffff",
              color: "#0A0A0A",
              borderColor: "#ffffff",
              duration: 0.3,
            }),
          onLeaveBack: () =>
            gsap.to(node, {
              backgroundColor: "#0A0A0A",
              color: "#a3a3a3",
              borderColor: "rgba(255,255,255,0.2)",
              duration: 0.3,
            }),
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      id="experience"
      className="space-y-10 pt-6 select-none"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-[0.2em] block mb-1">
            [03] Career Chronology
          </span>
          <h2 className="font-syne font-black text-3xl sm:text-5xl tracking-tight text-white uppercase">
            EXPERIENCE &amp; EDUCATION
          </h2>
        </div>
        <p className="font-mono text-xs text-neutral-400 max-w-md leading-relaxed md:text-right font-light">
          A continuous record of engineering apprenticeships, institutional
          digitization, and production deliveries.
        </p>
      </div>

      {/* Timeline */}
      <div ref={listRef} className="relative space-y-8 md:space-y-10">
        {/* Jalur dasar (redup) */}
        <div
          className="absolute left-5 md:left-1/2 -translate-x-1/2 top-10 bottom-0 w-px bg-white/10 mask-[linear-gradient(to_bottom,#000_90%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,#000_90%,transparent)]"
          aria-hidden="true"
        />
        {/* Jalur progres (terisi saat scroll) */}
        <div
          className="timeline-progress absolute left-5 md:left-1/2 -translate-x-1/2 top-10 bottom-0 w-px bg-linear-to-b from-white via-white/70 to-white/10 mask-[linear-gradient(to_bottom,#000_90%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,#000_90%,transparent)]"
          aria-hidden="true"
        />

        {EXPERIENCES.map((item, idx) => {
          const isLeft = idx % 2 === 0;

          return (
            <div
              key={idx}
              className={`career-card-wrapper relative pl-14 md:pl-0 md:grid md:grid-cols-2 ${
                isLeft ? "md:pr-14" : "md:pl-14"
              }`}
            >
              {/* Node bernomor di jalur */}
              <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-5 z-10">
                {idx === 0 && (
                  <span
                    className="absolute inset-0 rounded-full bg-emerald-400/30 animate-ping"
                    aria-hidden="true"
                  />
                )}
                <div className="timeline-node relative w-10 h-10 rounded-full bg-obsidian text-neutral-400 border border-white/20 flex items-center justify-center font-mono text-[11px] font-bold shadow-[0_0_0_6px_rgba(10,10,10,1)]">
                  {item.num}
                </div>
              </div>

              {/* Konektor node -> kartu */}
              <span
                className={`absolute top-9.75 h-px bg-white/20 left-10 w-4 md:w-9 ${
                  isLeft ? "md:left-auto md:right-5" : "md:left-5"
                }`}
                aria-hidden="true"
              />

              {/* Kartu */}
              <div className={isLeft ? "md:col-start-1" : "md:col-start-2"}>
                <div className="career-card bg-darkgray border border-white/10 hover:border-white/30 rounded-sm p-6 sm:p-7 flex flex-col justify-between space-y-4 group transition-all duration-300 hover:-translate-y-1 shadow-lg">
                  {/* Top Indicator */}
                  <div className="flex items-center justify-between font-mono text-xs border-b border-white/10 pb-3">
                    <span className="font-sans font-black text-xl text-neutral-600 group-hover:text-white transition-colors">
                      {item.num}
                    </span>
                    <span className="text-[11px] font-semibold text-neutral-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-sm">
                      {item.period}
                    </span>
                  </div>

                  {/* Role & Org */}
                  <div className="space-y-1.5">
                    <h3 className="font-syne font-bold text-base sm:text-lg text-white tracking-wide uppercase">
                      {item.role}
                    </h3>
                    <p className="font-mono text-xs text-neutral-300 tracking-wider uppercase font-semibold">
                      {item.org}
                    </p>
                    <p className="text-xs text-neutral-400 leading-relaxed font-normal pt-1 font-sans">
                      {item.desc}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="pt-3 border-t border-white/6 flex flex-wrap gap-1.5">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-mono text-[10px] text-neutral-400 bg-black/40 border border-white/5 px-2 py-0.5 rounded-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
