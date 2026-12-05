import { useState, useEffect, useRef, useMemo } from "react";
import OpeningModal from "./components/OpeningModal/OpeningModal";
import Hero from "./components/Hero/Hero";
import BrideGroom from "./components/BrideGroom/BrideGroom";
import Event from "./components/Event/Event";
import Story from "./components/Story/Story";
import GiftRSVP from "./components/GiftRSVP/GiftRSVP";
import Footer from "./components/Footer/Footer";
import useScrollSpy from "./hooks/useScrollSpy";
import useScrollReveal from "./hooks/useScrollReveal";
import { submitRSVP, getRSVPs } from "./utils/api";
import { weddingData } from "./data/weddingData";
import { GUEST_LIST } from "./data/guests";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";

/**
 * Resolves guest entry from URL pathname (/nama-tamu) case-insensitively.
 * Returns null for root path (/) or unregistered slugs.
 */
function resolveGuestFromPath() {
  if (typeof window === "undefined") return null;
  try {
    const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, "");
    if (!rawPath) return null;
    const decodedSlug = decodeURIComponent(rawPath).trim().toLowerCase();
    if (!decodedSlug) return null;
    return (
      GUEST_LIST.find((guest) => guest.slug.toLowerCase() === decodedSlug) ||
      null
    );
  } catch {
    return null;
  }
}

export default function App() {
  const guestData = useMemo(() => resolveGuestFromPath(), []);
  const guestName = guestData ? guestData.name : "Tamu Undangan";

  const [isOpen, setIsOpen] = useState(false);
  const [isCoverDismissed, setIsCoverDismissed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLightbox, setActiveLightbox] = useState(null);
  const [rsvpTab, setRsvpTab] = useState("form");

  const defaultMaxPax =
    typeof guestData?.maxPax === "number" && guestData.maxPax > 0
      ? guestData.maxPax
      : /(&|partner|keluarga)/i.test(guestData?.name || "")
        ? 2
        : 1;

  // Form States untuk RSVP (otomatis terisi nama tamu & kuota pax yang terdaftar)
  const [form, setForm] = useState({
    name: guestData ? guestData.name : "",
    attendance: "hadir",
    pax: defaultMaxPax,
    message: "",
  });
  const [submittingRSVP, setSubmittingRSVP] = useState(false);
  const [comments, setComments] = useState([]);

  const audioRef = useRef(null);
  const activeSection = useScrollSpy([
    "home",
    "bride-groom",
    "event",
    "gallery",
    "hadiah",
    "rsvp",
  ]);

  // Animasi Bi-directional Scroll Reveal (Reversible saat scroll naik & turun)
  useScrollReveal(isOpen);

  // Fetch komentar RSVP dari database saat halaman dibuka untuk tamu valid
  useEffect(() => {
    if (!guestData) return;
    async function loadRSVPs() {
      const data = await getRSVPs();
      if (data && data.length > 0) {
        setComments(data);
      }
    }
    loadRSVPs();
  }, [guestData]);

  // Kunci scroll saat cover opening masih aktif ATAU saat lightbox foto terbuka
  useEffect(() => {
    if (!guestData) {
      document.body.style.overflow = "unset";
      return;
    }
    document.body.style.overflow =
      !isOpen || Boolean(activeLightbox) ? "hidden" : "unset";
  }, [guestData, isOpen, activeLightbox]);

  // Hentikan musik otomatis saat user berpindah tab, minimize browser, atau keluar dari website
  useEffect(() => {
    const stopAudio = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        audio.pause();
        setIsPlaying(false);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden || document.visibilityState === "hidden") {
        stopAudio();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", stopAudio);
    window.addEventListener("beforeunload", stopAudio);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", stopAudio);
      window.removeEventListener("beforeunload", stopAudio);
    };
  }, []);

  // Buka Undangan & Putar Musik + Sinkron Play Video Hero di gesture klik iOS
  const handleOpenInvitation = () => {
    setIsOpen(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
      const heroVid = document.querySelector("#home video");
      if (heroVid) {
        try {
          heroVid.muted = true;
          heroVid.currentTime = 0;
        } catch {
          // Abaikan jika metadata belum siap
        }
        heroVid.play().catch(() => {});
      }
    }
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.warn("Autoplay audio dicegah oleh browser:", err);
          setIsPlaying(false);
        });
    }
  };

  // Toggle Musik On / Off
  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true));
    }
  };

  // Submit RSVP & Ucapan (nama dikunci sesuai nama tamu undangan)
  const handleRSVPSubmit = async (e) => {
    e.preventDefault();
    const lockedName = guestData ? guestData.name : form.name.trim();
    if (!lockedName || !form.message.trim()) {
      return alert("Mohon lengkapi nama dan ucapan Anda!");
    }

    const isAttending = form.attendance === "hadir";
    const finalPax = isAttending ? Number(form.pax) || defaultMaxPax : 0;
    const payload = {
      timestamp: new Date().toISOString(),
      slug: guestData?.slug || "",
      side: guestData?.side || "",
      name: lockedName,
      attendance: isAttending ? "Hadir" : "Tidak Hadir",
      pax: finalPax,
      message: form.message.trim(),
    };

    setSubmittingRSVP(true);
    const result = await submitRSVP(payload);
    setSubmittingRSVP(false);

    if (!result?.success) {
      alert(result?.message || "Gagal mengirim ucapan. Mohon coba lagi.");
      return;
    }

    // Tujuan 2: Google Sheets Realtime Webhook (non-blocking, tidak gagalkan submit utama)
    const sheetsWebhookUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;
    if (sheetsWebhookUrl) {
      try {
        await fetch(sheetsWebhookUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });
      } catch (err) {
        console.warn("Google Sheets webhook gagal:", err);
      }
    }

    const newEntry = result.rsvp || {
      name: lockedName,
      attendance: payload.attendance,
      pax: finalPax,
      message: payload.message,
      created_at: payload.timestamp,
    };

    setComments([newEntry, ...comments]);
    setForm({
      name: guestName !== "Tamu Undangan" ? guestName : "",
      attendance: "hadir",
      pax: defaultMaxPax,
      message: "",
    });
    setRsvpTab("comments");
    alert(
      result?.message || "Terima kasih atas doa dan konfirmasi kehadiran Anda!",
    );
  };

  const navItems = [
    { id: "home", label: "Awal", icon: "🏛️" },
    { id: "bride-groom", label: "Mempelai", icon: "💍" },
    { id: "event", label: "Acara", icon: "📅" },
    { id: "gallery", label: "Galeri", icon: "📸" },
    { id: "hadiah", label: "Kado", icon: "🎁" },
    { id: "rsvp", label: "RSVP", icon: "💌" },
  ];

  // Background foto prewed untuk sisi kiri-kanan layar laptop/desktop (>440px)
  const desktopBackdrop = (
    <div
      aria-hidden="true"
      className="hidden min-[441px]:block fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    >
      <img
        src="/images/FotoPrewed_5.webp"
        alt=""
        className="w-full h-full object-cover object-center blur-[2px] scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/35 via-[#0f172a]/20 to-[#0f172a]/45" />
    </div>
  );

  // Guest Gatekeeper: Blokir akses jika root (/) atau slug tidak terdaftar di GUEST_LIST
  if (!guestData) {
    return (
      <div className="relative min-h-screen w-full flex justify-center bg-[#fef9e7] min-[441px]:bg-transparent">
        {desktopBackdrop}
        <div className="relative z-10 w-full max-w-[440px] min-h-screen bg-[#fef9e7] shadow-[0_0_60px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center px-7 py-12 text-center select-none">
          <div className="w-full max-w-[360px] rounded-3xl border border-[#3b5368]/20 bg-white/65 backdrop-blur-sm px-6 py-10 shadow-sm flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-[#3b5368]/10 border border-[#3b5368]/25 flex items-center justify-center mb-5 text-[#3b5368]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6"
                aria-hidden="true"
              >
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>

            <span className="font-sans text-[10px] tracking-[0.28em] uppercase font-semibold text-[#3b5368]/75 mb-2">
              {weddingData.couple.groom.shortName} &amp;{" "}
              {weddingData.couple.bride.shortName}
            </span>

            <h1 className="font-serif text-2xl font-semibold text-[#3b5368] tracking-wide mb-3">
              Undangan Bersifat Privat
            </h1>

            <div className="w-12 h-[1px] bg-[#3b5368]/30 mx-auto mb-4" />

            <p className="font-sans text-xs text-[#3b5368]/85 leading-relaxed">
              Mohon maaf, tautan undangan ini hanya dapat diakses melalui link
              khusus yang dikirimkan secara langsung oleh mempelai.
            </p>

            <p className="font-sans text-[11px] text-[#3b5368]/60 mt-5 leading-relaxed">
              Silakan periksa kembali pesan undangan Anda dan buka menggunakan
              tautan pribadi yang telah dibagikan.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="relative min-h-screen bg-primary min-[441px]:bg-transparent select-none w-full flex justify-center">
        {desktopBackdrop}
        <div className="w-full max-w-[440px] shadow-[0_0_60px_rgba(0,0,0,0.55)] min-h-screen bg-primary relative z-10 overflow-x-clip">
          {/* Audio Element Background */}
          <audio
            ref={audioRef}
            loop
            src={weddingData.media.musicUrl}
            preload="auto"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />

          {/* 1. Cover Screen Opening (Overlay Fixed z-50 di atas konten utama) */}
          {!isCoverDismissed && (
            <OpeningModal
              guestName={guestName}
              onOpen={handleOpenInvitation}
              onCloseComplete={() => setIsCoverDismissed(true)}
            />
          )}

          {/* 2. Main Invitation Content (sudah siap di DOM di balik cover, zero white flash) */}
          <div className="pb-24">
            <main className="w-full">
              {/* =========================================================================
                BAGIAN 1: HERO BANNER (Halaman Pembuka Pertama Setelah Buka Undangan)
                Komponen: src/components/Hero/Hero.jsx
                Isi: Nama Mempelai, Tanggal, & Foto Prewedding Utama
            ========================================================================= */}
              <Hero isPlaying={isOpen} />

              {/* =========================================================================
                  BAGIAN 2 & 3: AYAT SUCI AL-QUR'AN & PASANGAN MEMPELAI
                  Komponen: src/components/BrideGroom/BrideGroom.jsx
                  - Sub-Bagian 1: Ayat Suci QS. Ar-Rum: 21 (Frame_1.webp)
                  - Sub-Bagian 2: Profil Mempelai Pria & Wanita (Frame_4.webp + Janur)
              ========================================================================= */}
              <BrideGroom />

              {/* =========================================================================
                  BAGIAN 4 & 5: SAVE THE DATE & RANGKAIAN ACARA
                  Komponen: src/components/Event/Event.jsx
                  - Sub-Bagian 1: Banner Save the Date & 4 Kotak Countdown (FotoPrewed_2.webp)
                  - Sub-Bagian 2: Rangkaian Acara Akad & Resepsi (Frame_4.webp + Karangan Bunga 5)
              ========================================================================= */}
              <Event />

              {/* =========================================================================
                  BAGIAN 6 & 7: KISAH CINTA (OUR JOURNEY) & GALERI BAHAGIA
                  Background: Background_2.webp (panjang 5759px untuk 2 section sekaligus)
                  Ornamen: Gigi balang_atas di awal Story & Gigi balang_bawah di akhir Galeri
              ========================================================================= */}
              <div
                className="relative w-full bg-cover bg-top bg-no-repeat overflow-hidden"
                style={{ backgroundImage: "url('/images/Background_2.webp')" }}
              >
                {/* Ornamen Gigi Balang Atas */}
                <img
                  src="/images/Gigi balang_atas.webp"
                  alt="Ornamen Atas"
                  className="absolute top-0 left-0 w-full z-10 pointer-events-none select-none"
                />

                {/* BAGIAN 6: KISAH CINTA / LOVE STORY */}
                <Story />

                {/* Ornamen Bunga Dekorasi Antara Story & Galeri (Karangan Bunga 8) */}
                <div className="w-full max-w-[440px] relative z-20 pointer-events-none select-none my-3 px-0 reveal-on-scroll">
                  <img
                    src="/images/Karangan_Bunga_8_crop.webp"
                    alt="Karangan Bunga Pembatas"
                    className="w-full h-auto block animate-sway-garland"
                    draggable="false"
                  />
                </div>

                {/* BAGIAN 7: GALERI FOTO PREWEDDING (Card Stack Swiper) */}
                <section
                  id="gallery"
                  className="w-full pt-4 pb-16 px-4 text-center flex flex-col items-center relative overflow-hidden"
                >
                  <div className="w-full max-w-md flex flex-col items-center relative z-20">
                    <div className="reveal-on-scroll">
                      <h2 className="font-serif text-3xl text-accent-light font-medium tracking-wide drop-shadow-sm">
                        Galeri Bahagia
                      </h2>
                      <div className="w-12 h-[1px] bg-accent/50 mx-auto mt-2 mb-2" />
                    </div>

                    {/* Swiper Card Stack Container */}
                    <div className="w-[270px] aspect-[3/4] mx-auto py-8 reveal-on-scroll-zoom">
                      <Swiper
                        effect="cards"
                        grabCursor={true}
                        modules={[EffectCards]}
                        speed={380}
                        cardsEffect={{
                          slideShadows: false,
                          perSlideOffset: 7,
                          perSlideRotate: 3,
                        }}
                        className="w-full h-full"
                      >
                        {weddingData.gallery.map((item, idx) => {
                          // Jika tipe kartu Duo Landscape (2 foto atas-bawah dalam 1 kartu)
                          if (item.type === "duo" && item.photos?.length >= 2) {
                            const topPhoto = item.photos[0];
                            const botPhoto = item.photos[1];
                            return (
                              <SwiperSlide
                                key={idx}
                                className="rounded-2xl border border-[#D4A359]/40 shadow-xl overflow-hidden relative bg-charcoal/20 flex flex-col"
                              >
                                {/* Foto Landscape Atas */}
                                <div
                                  className="relative w-full h-1/2 overflow-hidden cursor-pointer group/top border-b border-[#D4A359]/30"
                                  onClick={() =>
                                    setActiveLightbox(topPhoto.url)
                                  }
                                >
                                  <img
                                    src={topPhoto.url}
                                    alt={topPhoto.caption || `Galeri ${idx + 1}a`}
                                    className="w-full h-full object-cover select-none group-hover/top:scale-105 transition-transform duration-500"
                                  />
                                  {topPhoto.caption && (
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-2.5 text-left pointer-events-none">
                                      <span className="text-white text-[11px] font-serif font-medium drop-shadow-md tracking-wide">
                                        {topPhoto.caption}
                                      </span>
                                    </div>
                                  )}
                                </div>

                                {/* Foto Landscape Bawah */}
                                <div
                                  className="relative w-full h-1/2 overflow-hidden cursor-pointer group/bot"
                                  onClick={() =>
                                    setActiveLightbox(botPhoto.url)
                                  }
                                >
                                  <img
                                    src={botPhoto.url}
                                    alt={botPhoto.caption || `Galeri ${idx + 1}b`}
                                    className="w-full h-full object-cover select-none group-hover/bot:scale-105 transition-transform duration-500"
                                  />
                                  {botPhoto.caption && (
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-2.5 text-left pointer-events-none">
                                      <span className="text-white text-[11px] font-serif font-medium drop-shadow-md tracking-wide">
                                        {botPhoto.caption}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </SwiperSlide>
                            );
                          }

                          // Kartu Foto Single Portrait Normal
                          return (
                            <SwiperSlide
                              key={idx}
                              className="rounded-2xl border border-[#D4A359]/40 shadow-xl overflow-hidden cursor-pointer relative group bg-charcoal/20"
                              onClick={() => setActiveLightbox(item.url)}
                            >
                              <img
                                src={item.url}
                                alt={item.caption || `Galeri ${idx + 1}`}
                                className="w-full h-full object-cover select-none pointer-events-none group-hover:scale-105 transition-transform duration-500"
                              />
                              {item.caption && (
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-4 text-left pointer-events-none">
                                  <span className="text-white text-xs font-serif font-medium drop-shadow-md tracking-wide">
                                    {item.caption}
                                  </span>
                                </div>
                              )}
                            </SwiperSlide>
                          );
                        })}
                      </Swiper>
                    </div>

                    {/* Subtle Swipe Hint */}
                    <p className="text-[11px] text-white/70 mt-2 italic flex items-center justify-center gap-1.5">
                      <span>Geser kartu untuk melihat foto lainnya</span>
                    </p>
                  </div>
                </section>

                {/* Ornamen Gigi Balang Bawah */}
                <img
                  src="/images/Gigi balang_bawah.webp"
                  alt="Ornamen Bawah"
                  className="absolute bottom-0 left-0 w-full z-10 pointer-events-none select-none"
                />
              </div>

              {/* =========================================================================
                  BAGIAN 8 & 9: WEDDING GIFT + RSVP (GABUNGAN)
                  Komponen: src/components/GiftRSVP/GiftRSVP.jsx
              ========================================================================= */}
              <GiftRSVP
                guestData={guestData}
                form={form}
                setForm={setForm}
                rsvpTab={rsvpTab}
                setRsvpTab={setRsvpTab}
                comments={comments}
                submittingRSVP={submittingRSVP}
                handleRSVPSubmit={handleRSVPSubmit}
              />

              {/* Bagian 10: Penutup & Footer (FotoPrewed_5 + Background_2 + Redxugar) */}
              <Footer />
            </main>

            {/* 3. Floating Bottom Navigation Bar */}
            {isOpen && (
              <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 glass-card px-4 py-2.5 rounded-full flex gap-4 shadow-xl backdrop-blur-md border border-accent/30 max-w-[390px] w-[90%] justify-around animate-fade-in-up">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`flex flex-col items-center transition-all duration-300 ${
                        isActive
                          ? "text-secondary scale-110 font-bold"
                          : "text-charcoal/45 hover:text-charcoal"
                      }`}
                    >
                      <span className="text-sm">{item.icon}</span>
                      <span className="text-[9px] uppercase tracking-wider mt-0.5">
                        {item.label}
                      </span>
                    </a>
                  );
                })}
              </nav>
            )}

            {/* 4. Floating Music Player (Spinning Disc - tetap di dalam frame 440px) */}
            {isOpen && (
              <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-40 pointer-events-none">
                <button
                  onClick={toggleAudio}
                  className={`pointer-events-auto absolute top-5 right-4 w-11 h-11 rounded-full glass-card flex items-center justify-center shadow-lg border border-accent/40 cursor-pointer active:scale-90 transition-transform animate-fade-in ${
                    isPlaying
                      ? "animate-spin-slow text-accent"
                      : "text-charcoal/40"
                  }`}
                  title={isPlaying ? "Jeda Musik" : "Putar Musik"}
                >
                  <div className="w-8 h-8 rounded-full bg-secondary/15 flex items-center justify-center text-sm">
                    {isPlaying ? "🎵" : "🔇"}
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 5. Lightbox Modal Gallery Zoom - Backdrop transparan tembus pandang dengan animasi smooth zoom */}
      {activeLightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-md flex items-center justify-center p-4 animate-lightbox-backdrop select-none"
          onClick={() => setActiveLightbox(null)}
        >
          <div
            className="relative max-w-full max-h-[85vh] flex items-center justify-center animate-lightbox-image"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightbox}
              alt="Full Zoom"
              className="max-w-full max-h-[85vh] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] object-contain border border-white/25"
            />
            <button
              onClick={() => setActiveLightbox(null)}
              className="absolute -top-3 -right-3 text-white/90 hover:text-white text-xl font-light w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-md border border-white/30 flex items-center justify-center cursor-pointer shadow-lg transition-transform active:scale-95"
              title="Tutup"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
