import React, { useRef, useEffect } from "react";
import { weddingData } from "../../data/weddingData";

export default function Hero({ isPlaying = false }) {
  const videoRef = useRef(null);

  // Batas waktu: putar intro 0 - 8 detik, lalu loop di detik 5.0 - 8.0
  const LOOP_START = 5.0;
  const LOOP_END = 8.0;
  const videoSrc = weddingData.media.heroVideo || "/videos/Opening_2.mp4";

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isPlaying) return;

    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const startFromBeginning = () => {
      try {
        video.currentTime = 0;
      } catch {
        // Abaikan jika metadata video belum siap
      }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Autoplay video background dicegah oleh browser:", err);
        });
      }
    };

    const handleCanPlay = () => {
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    if (video.readyState >= 1) {
      startFromBeginning();
    } else {
      video.addEventListener("loadedmetadata", startFromBeginning, {
        once: true,
      });
    }

    video.addEventListener("canplay", handleCanPlay);
    return () => {
      video.removeEventListener("loadedmetadata", startFromBeginning);
      video.removeEventListener("canplay", handleCanPlay);
    };
  }, [isPlaying]);

  const handleTimeUpdate = (e) => {
    const video = e.target;
    if (!isPlaying) return;
    if (video.currentTime >= LOOP_END) {
      video.currentTime = LOOP_START;
      if (video.paused) {
        video.play().catch(() => {});
      }
    }
  };

  const handleEnded = (e) => {
    const video = e.target;
    if (!isPlaying) return;
    video.currentTime = LOOP_START;
    video.play().catch(() => {});
  };

  return (
    <section
      id="home"
      className="min-h-screen min-h-[100dvh] relative w-full flex flex-col items-center justify-end overflow-hidden"
    >
      {/*
        Video Background Utama:
        - Hanya mulai play dari detik 0 setelah tombol "BUKA UNDANGAN" diklik (isPlaying = true).
        - Setelah melewati detik ke-8 (LOOP_END), melompat ke detik ke-5 (LOOP_START) dan looping terus.
      */}
      <video
        ref={videoRef}
        src={videoSrc}
        muted
        playsInline
        controls={false}
        disablePictureInPicture
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        poster={weddingData.media.heroVideoPoster || "/video-poster.webp"}
        className="bg-video-clean pointer-events-none absolute inset-0 w-full h-full object-cover"
      />

      {/* Indikator Scroll Minimalis */}
      <div className="relative z-10 pb-30 flex flex-col items-center pointer-events-none">
        <div className="w-8 h-14 rounded-full border border-white/50 flex items-start justify-center p-1 bg-black/25 backdrop-blur-xs shadow-md">
          <div className="w-1 h-2 bg-accent rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
