import React, { useRef, useState, useEffect } from "react";
import { weddingData } from "../../data/weddingData";

/**
 * Item Timeline Scrollytelling (Animasi Opsi 4: Scrollytelling)
 * Mengukur posisi kartu terhadap tengah layar. Saat berada di fokus scroll,
 * kartu dan dot timeline akan menyala (highlight emas, zoom halus, teks pekat).
 */
function ScrollytellingCard({ item, index }) {
  const cardRef = useRef(null);
  const [isActive, setIsActive] = useState(index === 0);

  useEffect(() => {
    const handleScroll = () => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const cardCenter = rect.top + rect.height / 2;

      // Elemen aktif saat berada di zona fokus pandangan pengguna (22% s/d 72% tinggi layar)
      const isCardInFocus =
        cardCenter > windowHeight * 0.22 && cardCenter < windowHeight * 0.72;
      setIsActive(isCardInFocus);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative transition-all duration-500 ease-out"
    >
      {/* Dot Bulat Timeline — membesar dan bersinar saat aktif */}
      <div
        className={`absolute top-2 rounded-full border-2 border-primary shadow-sm flex items-center justify-center transition-all duration-500 ${
          isActive
            ? "w-4 h-4 -left-[28px] bg-accent ring-4 ring-accent/35 scale-110"
            : "w-3.5 h-3.5 -left-[27px] bg-accent/60 scale-100"
        }`}
      />

      {/* Card Cerita — beralih dari redup ke terang saat di-scroll */}
      <div
        className={`p-4 rounded-2xl border transition-all duration-500 shadow-sm ${
          isActive
            ? "glass-card bg-white/95 border-accent/60 shadow-lg scale-[1.02] -translate-y-0.5"
            : "bg-white/60 border-secondary/15 opacity-60 scale-100"
        }`}
      >
        {item.year && (
          <span
            className={`text-[11px] font-bold font-serif tracking-wider block mb-0.5 transition-colors duration-300 ${
              isActive ? "text-accent-dark" : "text-accent/70"
            }`}
          >
            {item.year}
          </span>
        )}
        <h3
          className={`font-serif text-base font-semibold mb-1 transition-colors duration-300 ${
            isActive
              ? "text-secondary font-bold"
              : "text-secondary/80 font-medium"
          }`}
        >
          {item.title}
        </h3>
        <div
          className={`text-[11px] leading-relaxed transition-colors duration-300 flex flex-col gap-2.5 ${
            isActive ? "text-charcoal/90 font-medium" : "text-charcoal/65"
          }`}
        >
          {item.description
            .split("\n")
            .filter(Boolean)
            .map((para, i) => (
              <p key={i}>{para.trim()}</p>
            ))}
        </div>
      </div>
    </div>
  );
}

export default function Story() {
  const { story } = weddingData;

  if (!story || story.length === 0) return null;

  return (
    <section
      id="story"
      className="w-full pt-20 pb-4 sm:pb-6 px-6 text-center flex flex-col items-center relative overflow-hidden"
    >
      {/* ── Bunga Dekorasi di Belakang Kartu (z-10, di bawah z-20 konten) ── */}

      {/* Bunga Kiri Atas — Aksesoris_1 (bunga vertikal kiri) */}
      <img
        src="/images/Aksesoris_5_crop.webp"
        alt=""
        aria-hidden="true"
        draggable="false"
        className="absolute -left-5 top-20 w-[130px] pointer-events-none select-none z-10 animate-sway-flower-tl opacity-90 rotate-[8deg]"
      />

      {/* Bunga Kanan Atas — Karangan_Bunga_7_crop (karangan warna-warni) */}
      <div className="absolute -right-4 top-80 w-[120px] pointer-events-none select-none z-20 -scale-x-100">
        <img
          src="/images/Karangan_Bunga_7_crop.webp"
          alt=""
          aria-hidden="true"
          draggable="false"
          className="w-full h-auto animate-sway-flower-tr opacity-90"
        />
      </div>

      {/* Bunga Kiri Tengah-Bawah — Karangan_Bunga_3_crop */}
      <div className="absolute left-[20px] top-[48%] w-[120px] pointer-events-none select-none z-10 -scale-x-100 rotate-[15deg]">
        <img
          src="/images/Karangan_Bunga_3_crop.webp"
          alt=""
          aria-hidden="true"
          draggable="false"
          className="w-full h-auto animate-sway-flower-bl opacity-85"
        />
      </div>

      {/* Bunga Kanan Bawah — Aksesoris_2_top (variasi warna berbeda) */}
      <img
        src="/images/Karangan_Bungan_6_crop.webp"
        alt=""
        aria-hidden="true"
        draggable="false"
        className="absolute -right-5 bottom-[1px] w-[130px] pointer-events-none select-none z-10 animate-sway-flower-br opacity-85"
      />

      {/* Konten Utama (z-20 di atas bunga) */}
      <div className="max-w-md w-full flex flex-col items-center relative z-20">
        {/* Section Header */}
        <div className="reveal-on-scroll">
          <span className="text-xs tracking-[0.3em] font-medium text-accent uppercase block mb-1">
            Our Journey
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-secondary font-medium tracking-wide">
            Kisah Cinta Kami
          </h2>
          <div className="w-12 h-[1px] bg-accent/50 mx-auto mt-2 mb-6" />
        </div>

        {/* Timeline Container dengan Scrollytelling */}
        <div className="relative border-l-2 border-accent/35 ml-2 md:ml-4 pl-5 flex flex-col gap-4 text-left w-full max-w-xs">
          {story.map((item, index) => (
            <div key={index} className="reveal-on-scroll">
              <ScrollytellingCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
