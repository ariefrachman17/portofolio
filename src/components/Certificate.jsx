import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const CERTIFICATES = [
  {
    num: "01",
    title: "Information Technology Intern",
    issuer: "PT. Kereta Api Indonesia Pariwisata",
    date: "Jan 2026 - Jul 2026",
    summary:
      "Provided daily technical support to over 50 users, configured MikroTik routers, UniFi/Ruijie access points, and Proxmox virtualization environments, and executed manual User Acceptance Testing (UAT) for the Lawang Sewu ticketing website.",
    tags: ["MikroTik", "UniFi", "Proxmox", "Ruijie", "UAT Testing"],
    media: [
      {
        type: "image",
        src: "/image/certificate/Sertifikat Magang.png",
        alt: "Certificate 1",
      },
    ],
  },
  {
    num: "02",
    title: "Computer Laboratory Assistant Coordinator",
    issuer: "Universitas Nasional",
    date: "Sep 2025 — Aug 2026",
    summary:
      "Led laboratory operations by providing technical troubleshooting to over 100 students and lecturers, managing equipment inventory and routine system updates, and coordinating international certification programs, workshops, and seminars.",
    tags: ["Windows OS", "Linux OS", "Microsoft Office", "Software Deployment"],
    media: [
      {
        type: "image",
        src: "/path/to/certificate2.jpg",
        alt: "Certificate 2",
      },
    ],
  },
  {
    num: "03",
    title: "Computer Laboratory Assistant",
    issuer: "Universitas Nasional",
    date: "Sep 2024 – Aug 2025",
    summary:
      "Maintained computer laboratory readiness for academic sessions by performing hardware and software troubleshooting, OS and application installations, antivirus updates, system backups, and equipment inventory management.",
    tags: ["Windows OS Installation", "Linux OS Installation", "Printers", "Hardware Troubleshooting", "Networking"],
    media: [
      {
        type: "image",
        src: "/path/to/certificate3.jpg",
        alt: "Certificate 3",
      },
    ],
  },
  {
    num: "04",
    title: "Software Development",
    issuer: "Pearson VUE Digital",
    date: "Oct 2026 - Oct 2031",
    summary:
      "Demonstrated proficiency in software development principles, programming languages, and best practices through the successful completion of the Pearson VUE Digital Software Development certification.",
    tags: ["Software Development", "Programming Languages", "Best Practices", "Pearson VUE Digital"],
    media: [
      {
        type: "image",
        src: "/image/certificate/Sertifikat Internasional.jpg",
        alt: "Certificate 4",
      },
    ],
  },
  {
    num: "05",
    title: "AWS Academy Graduate - Cloud Foundations",
    issuer: "AWS Academy",
    date: "Sep 7, 2026",
    summary:
      "Completed the AWS Academy Cloud Foundations training badge, covering foundational cloud computing concepts in a 20-hour course.",
    tags: ["AWS Academy", "Cloud Foundations", "Cloud Computing"],
    media: [
      {
        type: "image",
        src: "/image/certificate/Sertifikat AWS.png",
        alt: "AWS Academy Cloud Foundations certificate",
      },
    ],
  },
  {
    num: "06",
    title: "HCIA-Security V4.0",
    issuer: "Huawei ICT Academy",
    date: "Oct 31, 2025",
    summary:
      "Completed the HCIA-Security V4.0 course of study and examination at Huawei ICT Academy.",
    tags: ["Huawei", "Cybersecurity", "Network Security"],
    media: [
      {
        type: "image",
        src: "/image/certificate/Sertifikat HCIA.png",
        alt: "Huawei HCIA-Security V4.0 certificate",
      },
    ],
  },
  {
    num: "07",
    title: "ICETISI 2025 Organizing Committee",
    issuer: "Universitas Nasional",
    date: "Dec 1–2, 2025",
    summary:
      "Recognized for contributing to the organizing committee of the 1st International Conference on Emerging Trends in Information Systems and Informatics.",
    tags: ["ICETISI 2025", "Conference", "Organizing Committee"],
    media: [
      {
        type: "image",
        src: "/image/certificate/Sertifikat ICETISI.png",
        alt: "ICETISI 2025 organizing committee certificate",
      },
    ],
  },
  {
    num: "08",
    title: "TechSprint Innovation Cup 2026",
    issuer: "Codelab Indonesia",
    date: "2026",
    summary:
      "Participated in the Web Development category of the TechSprint Innovation Cup 2026.",
    tags: ["Web Development", "Competition", "TechSprint"],
    media: [
      {
        type: "image",
        src: "/image/certificate/Sertifikat Lomba.png",
        alt: "TechSprint Innovation Cup 2026 certificate",
      },
    ],
  },
  {
    num: "09",
    title: "Certified Cybersecurity Educator Professional",
    issuer: "Red Team Leaders",
    date: "Oct 17, 2026",
    summary:
      "Completed the requirements and passed the Certified Cybersecurity Educator Professional (CCEP) exam.",
    tags: ["Cybersecurity", "Red Team", "CCEP"],
    media: [
      {
        type: "image",
        src: "/image/certificate/Sertifikat Red Team.png",
        alt: "Certified Cybersecurity Educator Professional certificate",
      },
    ],
  },
  {
    num: "10",
    title: "SQL (Basic)",
    issuer: "HackerRank",
    date: "Sep 9, 2026",
    summary:
      "Passed the HackerRank SQL Basic skill certification test.",
    tags: ["SQL", "Database", "HackerRank"],
    media: [
      {
        type: "image",
        src: "/image/certificate/Sertifikat SQL basic.png",
        alt: "HackerRank SQL Basic certificate",
      },
    ],
  },
  {
    num: "11",
    title: "Indonesian Vizz Idol 2025 Volunteer",
    issuer: "Zenith Academy & PT Solusi Digital Kreasindo",
    date: "Nov 27, 2025",
    summary:
      "Recognized for volunteering and supporting the successful execution of Indonesian Vizz Idol 2025 at Universitas Nasional.",
    tags: ["Volunteer", "Event Support", "Community"],
    media: [
      {
        type: "image",
        src: "/image/certificate/Sertifikat Volunteer.jpg",
        alt: "Indonesian Vizz Idol 2025 volunteer certificate",
      },
    ],
  },
];

export default function Certificate() {
  const scrollAreaRef = useRef(null);
  const trackRef = useRef(null);
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [scrollState, setScrollState] = useState({
    scrollable: false,
    canPrev: false,
    canNext: false,
    width: 100,
    left: 0,
  });

  const updateScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const scrollable = maxScroll > 4;
    const width = scrollable
      ? (track.clientWidth / track.scrollWidth) * 100
      : 100;
    const progress = scrollable ? track.scrollLeft / maxScroll : 0;

    setScrollState({
      scrollable,
      canPrev: track.scrollLeft > 4,
      canNext: track.scrollLeft < maxScroll - 4,
      width,
      left: progress * (100 - width),
    });
  }, []);

  useLayoutEffect(() => {
    const scrollArea = scrollAreaRef.current;
    const track = trackRef.current;
    if (!scrollArea || !track) return;

    let animationFrame = 0;
    const syncTrackToPage = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const scrollDistance = scrollArea.offsetHeight - window.innerHeight;
      const areaTop =
        scrollArea.getBoundingClientRect().top + window.scrollY;
      const progress =
        scrollDistance > 0
          ? Math.min(
              1,
              Math.max(0, (window.scrollY - areaTop) / scrollDistance),
            )
          : 0;

      track.scrollLeft = progress * maxScroll;
      updateScroll();
    };
    const handleWindowScroll = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        syncTrackToPage();
      });
    };
    const updateScrollArea = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      scrollArea.style.height = `${window.innerHeight + maxScroll}px`;
      syncTrackToPage();
    };

    track.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    window.addEventListener("resize", updateScrollArea);
    updateScrollArea();

    return () => {
      track.removeEventListener("scroll", updateScroll);
      window.removeEventListener("scroll", handleWindowScroll);
      window.removeEventListener("resize", updateScrollArea);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [updateScroll]);

  const scrollByCard = (direction) => {
    const scrollArea = scrollAreaRef.current;
    const track = trackRef.current;
    if (!scrollArea || !track) return;

    const card = track.querySelector(".certificate-card-item");
    const step = card ? card.offsetWidth + 20 : track.clientWidth * 0.8;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 4) return;

    const targetLeft = Math.min(
      maxScroll,
      Math.max(0, track.scrollLeft + direction * step),
    );
    const scrollDistance = scrollArea.offsetHeight - window.innerHeight;
    const areaTop =
      scrollArea.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: areaTop + (targetLeft / maxScroll) * scrollDistance,
      behavior: "smooth",
    });
  };

  return (
    <div ref={scrollAreaRef} className="relative" style={{ height: "100vh" }}>
      <section
        id="certificates"
        className="sticky top-0 flex min-h-screen flex-col justify-center space-y-8 pt-6 select-none"
      >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-[0.2em] block mb-1">
            [04] Certificates & Awards
          </span>
          <h2 className="font-syne font-black text-3xl sm:text-5xl tracking-tight text-white uppercase">
            Certificates
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl mt-1.5 leading-relaxed font-sans font-light">
            Selected credentials and milestones across engineering, marketing,
            and technology.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
            {String(CERTIFICATES.length).padStart(2, "0")} Certificates
            {scrollState.scrollable && (
              <span className="sm:hidden"> · geser →</span>
            )}
          </span>

          {scrollState.scrollable && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!scrollState.canPrev}
                aria-label="Sertifikat sebelumnya"
                className="w-9 h-9 rounded-sm border border-white/15 text-neutral-300 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center cursor-pointer"
              >
                <i className="fa-solid fa-arrow-left text-xs"></i>
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!scrollState.canNext}
                aria-label="Sertifikat berikutnya"
                className="w-9 h-9 rounded-sm border border-white/15 text-neutral-300 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center cursor-pointer"
              >
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </button>
            </div>
          )}
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-hidden pt-2 pb-6 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {CERTIFICATES.map((item) => (
            <article
              key={item.num}
              className="certificate-card-item group flex min-w-0 shrink-0 basis-[85%] sm:basis-[calc(50%-10px)] lg:basis-[calc(25%-15px)] h-130 w-full flex-col overflow-hidden rounded-sm border border-white/10 bg-darkgray transition-all duration-300 hover:-translate-y-1.5 hover:border-white/30 hover:bg-[#161616] hover:shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveCertificate(item)}
                aria-label={`Lihat detail ${item.title}`}
                title={`Lihat detail ${item.title}`}
                className="relative block aspect-16/10 w-full shrink-0 cursor-pointer overflow-hidden border-b border-white/10 bg-darkgray text-left"
              >
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.02]">
                  {item.media.map((mediaItem, idx) => (
                    <img
                      key={idx}
                      src={mediaItem.src}
                      alt={mediaItem.alt}
                      className="h-full w-full object-cover"
                    />
                  ))}
                </div>
                <span className="absolute left-3 top-3 z-10 rounded-sm border border-white/15 bg-black/85 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  Certificate
                </span>
                <span className="absolute bottom-3 right-3 z-10 rounded-sm border border-white/10 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-neutral-200 backdrop-blur-md">
                  {item.num} / {String(CERTIFICATES.length).padStart(2, "0")}
                </span>
                <span className="pointer-events-none absolute inset-5 flex items-center justify-center bg-black/35 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="flex items-center gap-1.5 rounded-sm bg-white px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-xl">
                    <span>Lihat Detail</span>
                    <i
                      className="fa-solid fa-expand text-[9px]"
                      aria-hidden="true"
                    ></i>
                  </span>
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                <div className="space-y-1.5">
                  <h3 className="truncate text-left font-syne text-lg font-bold uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="truncate font-mono text-[11px] text-neutral-400">
                    {item.issuer}
                  </p>
                  <p className="line-clamp-2 pt-1 font-sans text-xs leading-relaxed text-neutral-400">
                    {item.summary}
                  </p>
                </div>

                <div className="space-y-3 border-t border-white/8 pt-3">
                  <div className="flex min-w-0 flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="truncate rounded-sm border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-neutral-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-white/8 pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                      {item.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveCertificate(item)}
                      aria-label={`Lihat detail ${item.title}`}
                      className="flex items-center gap-1.5 rounded-sm border border-white/20 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-neutral-200 transition-colors hover:bg-white hover:text-black"
                    >
                      <span>Detail</span>
                      <i
                        className="fa-solid fa-arrow-right text-[8px]"
                        aria-hidden="true"
                      ></i>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {scrollState.scrollable && (
          <div
            className="relative h-0.5 overflow-hidden rounded-full bg-white/10"
            aria-hidden="true"
          >
            <div
              className="absolute top-0 h-full rounded-full bg-white transition-[left] duration-150"
              style={{
                width: `${scrollState.width}%`,
                left: `${scrollState.left}%`,
              }}
            />
          </div>
        )}
      </div>

      {activeCertificate && (
        <CertificateModal
          certificate={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      )}
      </section>
    </div>
  );
}

function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-100 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detail sertifikat ${certificate.title}`}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative grid max-h-[94vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-t-xl border border-white/15 bg-[#0f0f0f] shadow-2xl sm:rounded-sm lg:grid-cols-5"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail sertifikat"
          className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 bg-black/70 text-white transition-colors hover:bg-white hover:text-black"
        >
          <i className="fa-solid fa-xmark text-sm" aria-hidden="true"></i>
        </button>

        <div className="flex min-h-64 items-center justify-center border-b border-white/10 bg-black p-5 sm:p-8 lg:col-span-3 lg:border-b-0 lg:border-r">
          {certificate.media.map((mediaItem, idx) => (
            <img
              key={idx}
              src={mediaItem.src}
              alt={mediaItem.alt}
              className="max-h-[60vh] max-w-full object-contain sm:max-h-[80vh]"
            />
          ))}
        </div>

        <div className="space-y-6 p-5 sm:p-7 lg:col-span-2">
          <div className="space-y-2 pr-10">
            <span className="inline-block rounded-sm border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
              Certificate {certificate.num}
            </span>
            <h3 className="wrap-break-word font-syne text-2xl font-black uppercase leading-tight text-white sm:text-3xl">
              {certificate.title}
            </h3>
            <p className="font-mono text-[11px] leading-relaxed text-neutral-400">
              {certificate.issuer}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10">
            <div className="bg-darkgray p-3">
              <dt className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
                Periode
              </dt>
              <dd className="mt-1 font-sans text-xs text-white">
                {certificate.date}
              </dd>
            </div>
            <div className="bg-darkgray p-3">
              <dt className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
                Penerbit
              </dt>
              <dd className="mt-1 font-sans text-xs text-white">
                {certificate.issuer}
              </dd>
            </div>
          </dl>

          <div className="space-y-2">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              Ringkasan
            </h4>
            <p className="font-sans text-sm leading-relaxed text-neutral-300">
              {certificate.summary}
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              Kompetensi
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {certificate.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] text-neutral-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
