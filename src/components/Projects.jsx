import React, { useState, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "ZooAsk",
    stack: "react",
    category: "Interactive Learning & Productivity Platform",
    demoUrl: "https://zooask.vercel.app",
    githubUrl: "https://github.com/ariefrachman17/zooask",
    images: [
      "/image/project/zooask.png",
      "/image/project/zooask1.png",
      "/image/project/zooask2.png",
      "/image/project/zooask3.png",
      "/image/project/zooask4.png",
    ],
    captions: [
      "Tampilan utama ZooAsk",
      "Tampilan ZooAsk 1",
      "Tampilan ZooAsk 2",
      "Tampilan ZooAsk 3",
      "Tampilan ZooAsk 4",
    ],
    role: "Full-Stack Web Application",
    type: "Interactive Educational Platform",
    icon: "fa-solid fa-paw",
    desc: "Platform belajar interaktif dengan kuis, Focus Mode Pomodoro, analisis perilaku, dan virtual pet.",
    overview:
      "ZooAsk membantu pengguna belajar melalui kuis interaktif, sesi fokus Pomodoro, analisis kebiasaan, dan gamifikasi virtual pet. Aplikasi menggunakan React, Firebase, dan Supabase.",
    highlights: [
      "Katalog kuis dan hasil dengan analisis performa",
      "Focus Mode Pomodoro dan riwayat sesi",
      "Analisis kebiasaan belajar",
      "Virtual pet dengan interaksi dan animasi",
    ],
    tags: ["#React", "#Vite", "#Firebase", "#Supabase"],
  },
  {
    title: "SEA Catering",
    stack: "laravel",
    category: "Healthy Meal Ordering & Catering Platform",
    githubUrl: "https://github.com/ariefrachman17/seacatering",
    images: [
      "/image/project/seacatering.png",
      "/image/project/seacatering1.png",
      "/image/project/seacatering2.png",
    ],
    captions: [
      "Halaman utama SEA Catering",
      "Tampilan SEA Catering 1",
      "Tampilan SEA Catering 2",
    ],
    role: "Full-Stack Web Application",
    type: "COMPFEST 17 Submission",
    icon: "fa-solid fa-utensils",
    desc: "Platform pemesanan dan pengelolaan layanan katering makanan sehat, termasuk pesanan dan langganan.",
    overview:
      "SEA Catering adalah platform untuk mengelola layanan katering makanan sehat, pesanan, langganan, dan interaksi pelanggan. Dibangun dengan Laravel 11, Livewire 3, Tailwind CSS, Alpine.js, dan MySQL.",
    highlights: [
      "Pemesanan katering makanan sehat",
      "Pengelolaan paket menu dan langganan",
      "Interaksi pelanggan melalui platform web",
    ],
    tags: ["#Laravel", "#Livewire", "#MySQL", "#TailwindCSS", "#AlpineJS"],
  },
  {
    title: "Run And Finish 2D",
    stack: "godot",
    category: "2D Platformer Game",
    githubUrl: "https://github.com/ariefrachman17/Run-And-Finish-2d",
    images: [
      "/image/project/game.png",
      "/image/project/game1.png",
      "/image/project/game2.png",
      "/image/project/game3.png",
    ],
    captions: [
      "Tampilan game Run And Finish 2D",
      "Gameplay Run And Finish 2D 1",
      "Gameplay Run And Finish 2D 2",
      "Gameplay Run And Finish 2D 3",
    ],
    role: "Game Project",
    type: "2D Platformer",
    icon: "fa-solid fa-gamepad",
    desc: "Game platformer 2D dengan tantangan dan tujuan untuk mencapai garis akhir.",
    overview:
      "Run And Finish 2D adalah proyek game platformer 2D yang dibuat menggunakan Godot.",
    highlights: [
      "Gameplay platformer 2D",
      "Level dengan rintangan dan collectible",
      "Dibuat menggunakan Godot",
    ],
    tags: ["#Godot", "#GDScript", "#2DPlatformer"],
  },
];

const FILTERS = [
  { key: "all", label: "All Works" },
  { key: "react", label: "React" },
  { key: "laravel", label: "Laravel" },
  { key: "godot", label: "Godot" },
];

/* =========================================================
   PROJECT CARD
   ========================================================= */
function ProjectCard({ project, onOpen }) {
  const images = project.images || [project.image];
  const primaryImg = images[0] || "";
  const hasDualMode = Boolean(project.mobileImages && project.desktopImages);

  return (
    <div className="min-w-0 w-full h-full bg-darkgray hover:bg-[#161616] border border-white/10 hover:border-white/30 rounded-sm overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl select-none">
      {/* 1. Preview (klik = buka detail) */}
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative aspect-16/10 bg-black overflow-hidden border-b border-white/10 block cursor-pointer w-full text-left"
        title={`Lihat detail ${project.title}`}
      >
        <img
          src={primaryImg}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity" />

        <div className="absolute top-3 left-3 z-10">
          <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-sm bg-black/85 backdrop-blur-md border border-white/15 text-white">
            {project.stack}
          </span>
        </div>

        {hasDualMode && (
          <div className="absolute top-3 right-3 z-10">
            <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-sm bg-black/80 backdrop-blur-md border border-white/10 text-emerald-400 flex items-center gap-1">
              <i className="fa-solid fa-mobile-screen text-[8px]"></i>
              <span>Desktop &amp; Mobile</span>
            </span>
          </div>
        )}

        {/* Jumlah foto */}
        {images.length > 1 && (
          <div className="absolute bottom-3 right-3 z-10">
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-sm bg-black/80 backdrop-blur-md border border-white/10 text-neutral-200 flex items-center gap-1.5">
              <i className="fa-regular fa-images text-[9px]"></i>
              <span>{images.length}</span>
            </span>
          </div>
        )}

        {/* Hover cue */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-black bg-white px-3 py-1.5 rounded-sm shadow-xl flex items-center gap-1.5">
            <span>Lihat Detail</span>
            <i className="fa-solid fa-expand text-[9px]"></i>
          </span>
        </div>
      </button>

      {/* 2. Konten */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="font-syne font-bold text-lg text-white hover:text-neutral-300 transition-colors truncate uppercase text-left w-full cursor-pointer"
          >
            {project.title}
          </button>
          <p className="font-mono text-[11px] text-neutral-400 truncate">
            {project.category}
          </p>
          <p className="text-xs text-neutral-400 font-normal line-clamp-2 leading-relaxed pt-1 font-sans">
            {project.desc}
          </p>
        </div>

        {/* 3. Tag + aksi */}
        <div className="pt-3 border-t border-white/8 space-y-3">
          <div className="flex flex-wrap gap-1.5 text-neutral-400 min-w-0">
            {project.tags.slice(0, 3).map((tag, tIdx) => (
              <span
                key={tIdx}
                className="px-2 py-0.5 rounded-sm bg-white/5 border border-white/10 text-neutral-300 font-mono text-[10px] truncate"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="flex-1 px-2.5 py-1.5 rounded-sm bg-transparent hover:bg-white/10 border border-white/20 text-neutral-200 font-mono text-[11px] uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <i className="fa-regular fa-images text-[10px]"></i>
              <span>Detail</span>
            </button>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1.5 rounded-sm bg-neutral-900 hover:bg-neutral-800 border border-white/15 text-neutral-300 hover:text-white font-mono text-[11px] uppercase tracking-wider transition-colors flex items-center gap-1.5"
                title="Buka Repositori GitHub"
              >
                <i className="fa-brands fa-github text-xs"></i>
                <span className="hidden sm:inline">Repo</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-sm bg-white hover:bg-neutral-200 text-black font-mono font-bold text-[11px] uppercase tracking-wider transition-all duration-200 hover:scale-[1.02] flex items-center gap-1.5 shadow-sm"
                title="Kunjungi live demo"
              >
                <span>Live</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[8px]"></i>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   DETAIL MODAL (galeri + keterangan)
   ========================================================= */
function ProjectModal({ project, onClose }) {
  const images = project.images || [project.image];
  const [i, setI] = useState(0);
  const touchX = useRef(null);
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const thumbsRef = useRef(null);

  const go = useCallback(
    (d) => setI((p) => (p + d + images.length) % images.length),
    [images.length],
  );

  // Esc / panah keyboard + kunci scroll body
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, go]);

  // Thumbnail aktif selalu terlihat
  useEffect(() => {
    const el = thumbsRef.current?.children[i];
    el?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: "smooth",
    });
  }, [i]);

  useGSAP(
    () => {
      gsap.from(panelRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.35,
        ease: "power2.out",
        clearProps: "all",
      });
    },
    { scope: overlayRef },
  );

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  const meta = [
    ["Peran", project.role],
    ["Jenis", project.type],
    ["Stack Utama", project.stack],
    ["Dokumentasi", `${images.length} tampilan`],
  ].filter(([, v]) => v);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-100 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detail proyek ${project.title}`}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl max-h-[94vh] overflow-y-auto bg-[#0f0f0f] border border-white/15 rounded-t-xl sm:rounded-sm shadow-2xl grid grid-cols-1 lg:grid-cols-5"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-3 right-3 z-30 w-9 h-9 rounded-sm bg-black/70 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center cursor-pointer"
        >
          <i className="fa-solid fa-xmark text-sm"></i>
        </button>

        {/* ---------- Galeri ---------- */}
        <div className="lg:col-span-3 p-4 sm:p-5 space-y-3 min-w-0">
          <div
            className="relative aspect-16/10 bg-black border border-white/10 rounded-sm overflow-hidden select-none"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={onTouchEnd}
          >
            <img
              key={i}
              src={images[i]}
              alt={`${project.title} — ${project.captions?.[i] || `tampilan ${i + 1}`}`}
              className="w-full h-full object-contain"
            />

            <span className="absolute top-3 left-3 font-mono text-[10px] px-2 py-1 rounded-sm bg-black/80 border border-white/15 text-white">
              {String(i + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </span>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Gambar sebelumnya"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-sm bg-black/70 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center cursor-pointer"
                >
                  <i className="fa-solid fa-chevron-left text-xs"></i>
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Gambar berikutnya"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-sm bg-black/70 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center cursor-pointer"
                >
                  <i className="fa-solid fa-chevron-right text-xs"></i>
                </button>
              </>
            )}
          </div>

          {/* Keterangan gambar */}
          <p className="font-mono text-[11px] text-neutral-300 leading-relaxed min-h-10 flex items-start gap-2">
            <i className="fa-solid fa-circle-info text-[10px] text-neutral-500 mt-0.5"></i>
            <span>{project.captions?.[i] || `Tampilan ${i + 1}`}</span>
          </p>

          {/* Thumbnail */}
          {images.length > 1 && (
            <div
              ref={thumbsRef}
              className="flex gap-2 overflow-x-auto pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden"
            >
              {images.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setI(idx)}
                  aria-label={`Lihat gambar ${idx + 1}`}
                  className={`shrink-0 w-20 sm:w-24 aspect-16/10 rounded-sm overflow-hidden border transition-all cursor-pointer ${
                    idx === i
                      ? "border-white opacity-100"
                      : "border-white/10 opacity-50 hover:opacity-90"
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ---------- Informasi ---------- */}
        <div className="lg:col-span-2 p-5 sm:p-7 space-y-6 lg:border-l border-white/10 min-w-0">
          <div className="space-y-2 pr-10 lg:pr-0">
            <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-sm bg-white/5 border border-white/15 text-white inline-block">
              {project.stack}
            </span>
            <h3 className="font-syne font-black text-2xl sm:text-3xl text-white uppercase tracking-tight leading-tight wrap-break-word">
              {project.title}
            </h3>
            <p className="font-mono text-[11px] text-neutral-400 leading-relaxed">
              {project.category}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              Ringkasan
            </h4>
            <p className="text-sm text-neutral-300 leading-relaxed font-sans">
              {project.overview || project.desc}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
            {meta.map(([k, v]) => (
              <div key={k} className="bg-darkgray p-3">
                <dt className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
                  {k}
                </dt>
                <dd className="font-sans text-xs text-white mt-1 capitalize">
                  {v}
                </dd>
              </div>
            ))}
          </dl>

          {project.highlights?.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                Fitur Utama
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((h, hIdx) => (
                  <li
                    key={hIdx}
                    className="flex items-start gap-2.5 text-xs text-neutral-300 leading-relaxed font-sans"
                  >
                    <i className="fa-solid fa-check text-[9px] text-emerald-400 mt-1"></i>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-2.5">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              Teknologi
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2 py-0.5 rounded-sm bg-white/5 border border-white/10 text-neutral-300 font-mono text-[10px]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-sm bg-white hover:bg-neutral-200 text-black font-mono font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <span>Buka Live Demo</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-sm bg-transparent hover:bg-white/10 border border-white/25 text-white font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <i className="fa-brands fa-github text-sm"></i>
                <span>Repository</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   PROJECTS SECTION (carousel)
   ========================================================= */
export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [sc, setSc] = useState({
    scrollable: false,
    canPrev: false,
    canNext: false,
    w: 100,
    l: 0,
  });

  const filteredProjects = PROJECTS.filter(
    (p) => filter === "all" || p.stack === filter,
  );

  // Hitung status carousel (panah + progress bar)
  const updateScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const scrollable = max > 4;
    const w = scrollable ? (el.clientWidth / el.scrollWidth) * 100 : 100;
    const ratio = scrollable ? el.scrollLeft / max : 0;
    setSc({
      scrollable,
      canPrev: el.scrollLeft > 4,
      canNext: el.scrollLeft < max - 4,
      w,
      l: ratio * (100 - w),
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    updateScroll();
    return () => {
      el.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [updateScroll]);

  // Ganti filter -> kembali ke awal
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    const r = requestAnimationFrame(updateScroll);
    return () => cancelAnimationFrame(r);
  }, [filter, updateScroll]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(".project-card-item");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const closeModal = useCallback(() => setActive(null), []);

  useGSAP(
    () => {
      gsap.from(".project-card-item", {
        scrollTrigger: {
          trigger: "#projects-grid",
          start: "top 90%",
          toggleActions: "play none none none",
          once: true,
        },
        y: 25,
        opacity: 0,
        stagger: 0.08,
        duration: 0.5,
        ease: "power2.out",
        clearProps: "all",
      });
    },
    { scope: sectionRef, dependencies: [filter] },
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="space-y-8 pt-6 select-none"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-[0.2em] block mb-1">
            [02] Selected Works
          </span>
          <h2 className="font-syne font-black text-3xl sm:text-5xl tracking-tight text-white uppercase">
            Engineering Projects
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl mt-1.5 leading-relaxed font-sans font-light">
            Koleksi aplikasi dan sistem web yang dideploy secara publik. Buka
            detail untuk melihat galeri, fitur, dan teknologi yang digunakan.
          </p>
        </div>

        {/* Filter tabs (bisa digeser di HP kecil) */}
        <div className="flex items-center gap-1 bg-neutral-950 p-1 rounded-sm border border-white/15 font-mono text-xs text-neutral-300 w-fit max-w-full overflow-x-auto self-start md:self-end scrollbar-none [&::-webkit-scrollbar]:hidden">
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-3.5 py-1.5 rounded-sm font-semibold transition-all duration-200 cursor-pointer uppercase tracking-wider text-[11px] whitespace-nowrap ${
                filter === key
                  ? "bg-white text-black font-bold shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Carousel */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
            {String(filteredProjects.length).padStart(2, "0")} Projects
            {sc.scrollable && <span className="sm:hidden"> · geser →</span>}
          </span>

          {sc.scrollable && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!sc.canPrev}
                aria-label="Proyek sebelumnya"
                className="w-9 h-9 rounded-sm border border-white/15 text-neutral-300 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center cursor-pointer"
              >
                <i className="fa-solid fa-arrow-left text-xs"></i>
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!sc.canNext}
                aria-label="Proyek berikutnya"
                className="w-9 h-9 rounded-sm border border-white/15 text-neutral-300 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center cursor-pointer"
              >
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </button>
            </div>
          )}
        </div>

        <div
          ref={trackRef}
          id="projects-grid"
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pt-2 pb-6 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="project-card-item flex min-w-0 shrink-0 snap-start basis-[85%] sm:basis-[calc(50%-10px)] lg:basis-[calc(25%-15px)] h-130 w-full"
            >
              <ProjectCard project={project} onOpen={setActive} />
            </div>
          ))}
        </div>

        {/* Progress bar */}
        {sc.scrollable && (
          <div
            className="relative h-0.5 bg-white/10 rounded-full overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="absolute top-0 h-full bg-white rounded-full transition-[left] duration-150"
              style={{ width: `${sc.w}%`, left: `${sc.l}%` }}
            />
          </div>
        )}
      </div>

      {active && (
        <ProjectModal
          key={active.title}
          project={active}
          onClose={closeModal}
        />
      )}
    </section>
  );
}
