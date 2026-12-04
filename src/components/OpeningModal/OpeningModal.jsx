import React, { useState, useEffect, useRef } from "react";
import { weddingData } from "../../data/weddingData";

// ============================================================================
// 🎬 KONFIGURASI VIDEO OPENING — EDIT MANUAL DI SINI
// ============================================================================

// Detik ke berapa video mulai diulang (loop point).
// Misal: jika video 10 detik dan kamu mau loop dari detik ke-2, isi 2.
const VIDEO_LOOP_START_SECOND = 8.2;

// Detik ke berapa UI muncul (kotak tamu + tombol buka undangan).
// Misal: 5 = UI akan muncul setelah video berjalan 5 detik.
const UI_APPEAR_AT_SECOND = 5;

// ============================================================================

export default function OpeningModal({ guestName, onOpen, onCloseComplete }) {
  const [isClosing, setIsClosing] = useState(false);
  const [showUI, setShowUI] = useState(false); // kontrol animasi muncul UI
  const videoRef = useRef(null);
  const timerRef = useRef(null);

  const { groom, bride } = weddingData.couple;
  const { dateFormatted } = weddingData.events.akad;

  // --------------------------------------------------------------------------
  // Pemutaran video & deteksi waktu
  // --------------------------------------------------------------------------
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Pastikan atribut HTML muted + playsinline diset eksplisit untuk Safari/WebView
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const tryPlay = () => {
      if (!video || !video.paused) return;
      video.muted = true;
      const p = video.play();
      if (p !== undefined) {
        p.catch(() => {});
      }
    };

    tryPlay();

    // Retry otomatis begitu metadata / frame siap & pada interaksi sentuh pertama jika diblokir browser
    video.addEventListener("loadedmetadata", tryPlay);
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);

    const handleFirstTouch = () => {
      tryPlay();
    };
    window.addEventListener("touchstart", handleFirstTouch, {
      passive: true,
      once: true,
    });
    window.addEventListener("pointerdown", handleFirstTouch, {
      passive: true,
      once: true,
    });

    // Fallback pengaman untuk iOS Safari (misal Low Power Mode memblokir autoplay video):
    // memastikan UI tombol "BUKA UNDANGAN" tetap muncul meski timeupdate tidak berjalan
    timerRef.current = setTimeout(() => {
      setShowUI(true);
    }, UI_APPEAR_AT_SECOND * 1000 + 500);

    // Handler timeupdate: cek loop point & UI appear
    const handleTimeUpdate = () => {
      const t = video.currentTime;

      // Loop: saat video mendekati akhir (0.3 detik sebelum end), lompat ke loop start
      if (video.duration && t >= video.duration - 0.5) {
        video.currentTime = VIDEO_LOOP_START_SECOND;
        video.play().catch(() => {});
      }

      // Tampilkan UI pada detik yang ditentukan (hanya sekali)
      if (!showUI && t >= UI_APPEAR_AT_SECOND) {
        setShowUI(true);
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => {
      video.removeEventListener("loadedmetadata", tryPlay);
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      window.removeEventListener("touchstart", handleFirstTouch);
      window.removeEventListener("pointerdown", handleFirstTouch);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --------------------------------------------------------------------------
  // Klik tombol Buka Undangan:
  // 1. Langsung panggil onOpen() agar musik mulai berputar & Hero di belakang aktif
  // 2. Berikan animasi fade-out + scale-105 halus pada overlay cover
  // 3. Setelah transisi selesai (700ms), panggil onCloseComplete() untuk unmount
  // --------------------------------------------------------------------------
  const handleOpenClick = () => {
    setIsClosing(true);
    if (onOpen) onOpen();

    setTimeout(() => {
      if (onCloseComplete) {
        onCloseComplete();
      }
    }, 700);
  };

  return (
    // =========================================================================
    // CONTAINER UTAMA: Centered mobile-width overlay (440px) full top-to-bottom
    // isClosing → animasi fade-out + scale sebelum unmount
    // =========================================================================
    <div className="fixed inset-0 z-50 flex justify-center pointer-events-none">
      <div
        className={`w-full max-w-[440px] h-full bg-[#152f4b] relative overflow-hidden pointer-events-auto shadow-[0_0_60px_rgba(0,0,0,0.55)] transition-all duration-700 ease-out ${
          isClosing
            ? "opacity-0 scale-105 pointer-events-none"
            : "opacity-100 scale-100"
        }`}
      >
      {/* =====================================================================
          VIDEO BACKGROUND
          src: /videos/Opening_1.mp4
          Loop dikelola manual via timeupdate (bukan atribut loop bawaan)
          playsInline: wajib untuk iOS agar tidak fullscreen otomatis
      ===================================================================== */}
      <video
        ref={videoRef}
        src="/videos/Opening_1.mp4"
        className="bg-video-clean pointer-events-none absolute inset-0 w-full h-full object-cover object-bottom"
        autoPlay
        playsInline
        muted
        controls={false}
        disablePictureInPicture
        preload="auto"
      />

      {/* Gradient overlay tipis agar teks tetap terbaca */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60 pointer-events-none" />

      {/* =====================================================================
          KONTEN UI — Muncul pada detik UI_APPEAR_AT_SECOND
          Posisi: top-[50%]
          Animasi: fade + slide-up saat showUI = true
      ===================================================================== */}
      <div
        className={`absolute left-0 right-0 flex flex-col items-center px-6 gap-4 transition-all duration-700 ease-out ${
          showUI
            ? "opacity-100 translate-y-0" // ← muncul
            : "opacity-0 translate-y-6 pointer-events-none" // ← tersembunyi
        }`}
        style={{ top: "50%" }} // ← UBAH ANGKA INI untuk geser posisi vertikal
      >
        {/* ==================================================================
            KOTAK 1: Kepada Yth. / Nama Tamu
            Kaca gelap semi-transparan dengan border tipis
        ================================================================== */}
        <div
          className="w-full max-w-[300px] px-5 py-1 rounded-2xl text-center"
          // style={{ background: "rgba(0,0,0,0.38)" }}
        >
          <span className="text-[10px] text-white/70 uppercase tracking-[0.25em] block mb-1 font-medium">
            Kepada Yth. Bapak/Ibu/Saudara/i:
          </span>
          <h2 className="font-serif text-xl text-white font-semibold tracking-wide leading-snug">
            {guestName || "Tamu Undangan"}
          </h2>
          <span className="text-[10px] text-white/50 block mt-1 italic">
            Di Tempat
          </span>
        </div>

        {/* ==================================================================
            KOTAK 2: Tombol "Buka Undangan"
            Gradient gold, animasi pulse halus
        ================================================================== */}
        <div className="w-full max-w-[280px] flex flex-col items-center">
          <button
            onClick={handleOpenClick}
            className="group w-[200px] py-2.5 px-5 rounded-full bg-gradient-to-r from-[#BC6730]/50 to-[#FFB56E]/50 text-white font-semibold text-[11px] tracking-widest uppercase shadow-xl hover:from-[#BC6730]/75 hover:to-[#FFB56E]/75 transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-center gap-2 animate-pulse-gold backdrop-blur-xs"
          >
            <span className="text-sm">✉️</span>
            <span>BUKA UNDANGAN</span>
          </button>
          <span className="text-[10px] text-white/55 mt-2 font-light text-center">
            * Sentuh tombol untuk membuka &amp; memutar musik
          </span>
        </div>
      </div>
      </div>
    </div>
  );
}
