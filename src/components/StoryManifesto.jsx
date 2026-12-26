import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const texts = [
  "Fullstack Developer",
  "IT Support Specialist",
];

const quickStatsList = [
  {
    message: "2+ Years of Experience",
    icon: (
      <svg
        className="w-4 h-4"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>
    ),
  },
  {
    message: "Javascript Main Language",
    icon: (
      <svg
        className="w-4 h-4"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="m8 8-4 4 4 4m8 0 4-4-4-4m-2-3-4 14"
        />
      </svg>
    ),
  },
  {
    message: "Fullstack Developer",
    icon: (
      <svg
        className="w-4 h-4"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M5 12V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M5 12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2M5 12h14m-7 4v3m-4 0h8"
        />
      </svg>
    ),
  },
];

export default function StoryManifesto() {
  const sectionRef = useRef(null);

  // ---- Typewriter ----
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    // selesai mengetik -> jeda, lalu mulai menghapus
    if (subIndex === texts[index].length + 1 && !reverse) {
      const pause = setTimeout(() => setReverse(true), 1400);
      return () => clearTimeout(pause);
    }
    // selesai menghapus -> pindah ke teks berikutnya
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }
    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (reverse ? -1 : 1)),
      reverse ? 35 : 80,
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  // ---- GSAP entrance ----
  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      tl.from(".profile-tag", {
        opacity: 0,
        y: 15,
        duration: 0.4,
        ease: "power2.out",
        clearProps: "all",
      });

      tl.from(
        ".profile-title-line",
        {
          yPercent: 100,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "all",
        },
        "-=0.2",
      );

      tl.from(
        ".profile-type",
        {
          opacity: 0,
          y: 10,
          duration: 0.4,
          ease: "power2.out",
          clearProps: "all",
        },
        "-=0.3",
      );

      tl.from(
        ".profile-narrative p",
        {
          opacity: 0,
          y: 15,
          stagger: 0.08,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "all",
        },
        "-=0.3",
      );

      tl.from(
        ".profile-cta a",
        {
          opacity: 0,
          y: 10,
          stagger: 0.06,
          duration: 0.4,
          ease: "power2.out",
          clearProps: "all",
        },
        "-=0.3",
      );

      // Kartu jatuh menggantung dari tali
      tl.from(
        ".badge-hang",
        {
          opacity: 0,
          y: -70,
          duration: 0.9,
          ease: "back.out(1.4)",
          clearProps: "opacity,y",
        },
        "-=0.6",
      );

      tl.from(
        ".profile-stat",
        {
          opacity: 0,
          x: 20,
          stagger: 0.12,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "opacity,x",
        },
        "-=0.3",
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="relative w-full bg-[#EAE7E1] text-black py-16 sm:py-24 border-b border-black/10 select-none overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(rgba(0,0,0,0.09) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* ================= LEFT COLUMN ================= */}
        {/* MOBILE FIX: translate hanya di desktop (lg), di HP tidak digeser ke atas */}
        <div className="lg:col-span-7 space-y-6 -translate-y-8 lg:-translate-y-16">
          <span className="profile-tag font-mono text-xs uppercase tracking-[0.25em] text-neutral-600 block">
            [01] THE PROFILE
          </span>

          {/* MOBILE FIX: nama 1 baris di HP (ukuran menyesuaikan lebar layar); desktop tetap text-5xl */}
          <h2 className="font-syne font-black tracking-tighter uppercase text-black text-3xl whitespace-nowrap lg:whitespace-normal lg:text-5xl leading-none">
            <div className="overflow-hidden">
              <span className="profile-title-line block">
                Hi, I'm Arief Rachman
              </span>
            </div>
          </h2>

          {/* Typewriter */}
          {/* MOBILE FIX: font sedikit lebih kecil di HP supaya teks tidak turun baris */}
          <div className="profile-type relative leading-none">
            <span className="text-black text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight">
              {`${texts[index].substring(0, subIndex)}`}
            </span>
            <span className="animate-cursor text-neutral-500 text-xl sm:text-2xl lg:text-3xl font-light">
              |
            </span>
          </div>

          {/* MOBILE FIX: teks 13px di HP agar lebih mudah dibaca */}
          <div className="profile-narrative space-y-3 font-sans text-[13px] sm:text-sm text-neutral-800 leading-relaxed max-w-lg font-normal">
            <p>
              Saya mengembangkan aplikasi web menggunakan <strong>React</strong>{" "}
              dan <strong>Laravel</strong>, serta memiliki pengalaman sebagai{" "}
              <strong>IT Support</strong> untuk membantu pengguna mengatasi
              kendala perangkat keras maupun perangkat lunak.
            </p>
            <p className="text-neutral-700">
              Pengalaman saya mencakup troubleshooting, instalasi sistem dan
              aplikasi, dukungan teknis pengguna, serta pemeliharaan perangkat
              dan jaringan.
            </p>
          </div>

          {/* MOBILE FIX: padding tombol lebih kecil di HP agar muat satu baris */}
          <div className="profile-cta pt-2 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-block px-5 sm:px-7 py-3.5 bg-black text-white font-mono text-xs uppercase tracking-widest font-bold rounded-sm hover:bg-neutral-800 transition-all shadow-md active:scale-95"
            >
              EXPLORE WORKS
            </a>
            <a
              href="https://linkedin.com/in/ariefrachman1"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-3.5 bg-transparent border border-black/30 text-black font-mono text-xs uppercase tracking-widest font-bold rounded-sm hover:bg-black/5 transition-all active:scale-95"
            >
              <i className="fa-brands fa-linkedin text-sm"></i>
              <span>LINKEDIN</span>
            </a>
          </div>
        </div>

        {/* ================= RIGHT COLUMN: ID CARD + LANYARD ================= */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="badge-hang relative w-full max-w-75 mt-28 lg:mt-0 lg:mr-5">
            {/* Quick Stats: sisi kanan kartu, agak ke tengah, zig-zag */}
            {/* <div className="absolute top-[30%] -right-4 sm:-right-8 lg:-right-14 z-30 flex flex-col items-end gap-4">
              {quickStatsList.map((stat, i) => (
                <div
                  key={i}
                  className={`profile-stat ${
                    i === 1 ? "mr-5 sm:mr-8" : i === 2 ? "mr-1 sm:mr-2" : "mr-0"
                  }`}
                >
                  <div
                    className="floating flex items-center gap-3 bg-[#EAE7E1]/85 backdrop-blur-xl border border-white/60 ring-1 ring-black/10 p-2 pr-4 rounded-full shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)]"
                    style={{ animationDelay: `${i * 0.6}s` }}
                  >
                    <div className="bg-black text-white p-2.5 rounded-full shadow-inner">
                      {stat.icon}
                    </div>
                    <span className="text-[11px] sm:text-xs font-bold tracking-tight text-black whitespace-nowrap">
                      {stat.message}
                    </span>
                  </div>
                </div>
              ))}
            </div> */}

            {/* Grup yang berayun: tali + klip + kartu */}
            <div
              className="badge-swing relative"
              style={{ transformOrigin: "50% -120px" }}
            >
              {/*
                MOBILE FIX: tali dibungkus wrapper. Di HP tali memudar ke atas
                (tidak menabrak teks/tombol di atasnya). Di desktop (lg) mask
                dimatikan, jadi tampilan tali sama persis seperti sebelumnya.
              */}
              <div className="absolute left-0 w-full h-40 bottom-[calc(100%-40px)] pointer-events-none z-10 mask-[linear-gradient(to_bottom,transparent_0%,#000_45%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_45%)] lg:mask-none lg:[-webkit-mask-image:none]">
                {/* Tali lanyard (menggantung dari atas section) */}
                <svg
                  className="absolute top-0 left-0 w-full h-30 overflow-visible"
                  viewBox="0 0 400 120"
                  preserveAspectRatio="xMidYMax slice"
                  aria-hidden="true"
                >
                  {/* dua pita tali bertemu di klip */}
                  <line
                    x1="60"
                    y1="-140"
                    x2="200"
                    y2="104"
                    stroke="#0A0A0A"
                    strokeWidth="16"
                  />
                  <line
                    x1="340"
                    y1="-140"
                    x2="200"
                    y2="104"
                    stroke="#0A0A0A"
                    strokeWidth="16"
                  />
                  {/* garis jahitan tipis */}
                  <line
                    x1="60"
                    y1="-140"
                    x2="200"
                    y2="104"
                    stroke="#EAE7E1"
                    strokeWidth="1.5"
                    strokeDasharray="5 6"
                    opacity="0.55"
                  />
                  <line
                    x1="340"
                    y1="-140"
                    x2="200"
                    y2="104"
                    stroke="#EAE7E1"
                    strokeWidth="1.5"
                    strokeDasharray="5 6"
                    opacity="0.55"
                  />
                  {/* ring logam */}
                  <circle
                    cx="200"
                    cy="100"
                    r="9"
                    fill="none"
                    stroke="#8d8a82"
                    strokeWidth="3"
                  />
                  {/* klip logam */}
                  <rect
                    x="186"
                    y="104"
                    width="28"
                    height="30"
                    rx="6"
                    fill="#d6d2c8"
                    stroke="#0A0A0A"
                    strokeWidth="2"
                  />
                  <rect
                    x="194"
                    y="112"
                    width="12"
                    height="6"
                    rx="3"
                    fill="#0A0A0A"
                    opacity="0.8"
                  />
                </svg>
              </div>

              {/* Kartu */}
              <div className="dossier-card group relative w-full overflow-hidden rounded-[28px] border border-white/15 bg-linear-to-b from-[#202027] via-[#111114] to-[#080809] p-3 pt-9 shadow-[0_35px_70px_-24px_rgba(0,0,0,0.75)] transition-all duration-500 hover:-translate-y-2 hover:border-white/25 hover:shadow-[0_42px_80px_-24px_rgba(0,0,0,0.8)]">
                {/* Lubang slot kartu */}
                <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-16 h-2.5 rounded-full border border-white/10 bg-black shadow-inner" />
                {/* kilau halus */}
                <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-br from-white/10 via-transparent to-transparent" />

                {/* Meta bar */}
                <div className="mb-3 flex items-center justify-between border-b border-white/10 px-2 pb-3 font-mono text-[9px] text-neutral-400 sm:text-[10px]">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.65)]"></span>
                    <span className="font-bold uppercase tracking-[0.16em] text-white">
                      Profile // RH-01
                    </span>
                  </div>
                  <span className="font-mono tracking-wider text-neutral-500">UTC+7</span>
                </div>

                {/* Foto */}
                <div className="relative mt-2.5 aspect-4/5 overflow-hidden rounded-[20px] border border-white/10 bg-[#17171b]">
                  <img
                    src="/image/Foto_arief.png"
                    alt="Arief Rachman - React, Laravel, and IT Support"
                    className="h-full w-full object-cover object-[center_18%] brightness-90 saturate-75 transition-all duration-700 group-hover:scale-[1.035] group-hover:brightness-100 group-hover:saturate-100"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[8px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md sm:text-[9px]">
                    Portfolio 2026
                  </span>

                  {/* MOBILE FIX: di HP nama & badge ditumpuk (tidak saling menimpa); mulai sm kembali sejajar */}
                  <div className="absolute inset-x-4 bottom-4 z-10 flex flex-col items-start gap-3 font-mono text-white sm:inset-x-5 sm:bottom-5">
                    <div className="space-y-1">
                      <h4 className="font-syne text-lg font-black uppercase leading-none tracking-tight text-white sm:text-xl">
                        Arief Rachman
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {["React", "Laravel", "IT Support"].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-wider text-neutral-100 backdrop-blur-md sm:text-[9px]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer kartu: ID + barcode */}
                <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-4 font-mono text-[9px] text-neutral-400 sm:text-[10px]">
                  <div className="space-y-1 leading-tight">
                    <p className="uppercase tracking-[0.18em] text-neutral-500">
                      Profile ID
                    </p>
                    <p className="font-bold tracking-[0.2em] text-white">RH-0001</p>
                  </div>
                  <div
                    className="h-7 flex-1 max-w-37.5 opacity-70"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(90deg,#fff 0 2px,transparent 2px 4px,#fff 4px 5px,transparent 5px 8px,#fff 8px 11px,transparent 11px 13px)",
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
