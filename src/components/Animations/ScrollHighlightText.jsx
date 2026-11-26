import React, { useRef, useState, useEffect } from "react";

/**
 * Komponen Animasi: Scroll-linked Text Highlight / Scrubbed Text Reveal
 * Efek: Teks yang awalnya redup/transparan secara bertahap terisi warna pekat
 * kata demi kata mengikuti posisi persis scroll pengguna (Apple-style text highlight).
 */
export default function ScrollHighlightText({
  text,
  className = "",
  activeColor = "#1e293b",
  inactiveColor = "rgba(51, 65, 85, 0.22)",
}) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Mulai saat elemen masuk dari 85% bawah layar
      // Selesai saat elemen mencapai 35% atas layar
      const start = windowHeight * 0.85;
      const end = windowHeight * 0.35;
      const current = rect.top;

      const rawProgress = (start - current) / (start - end);
      const clamped = Math.min(Math.max(rawProgress, 0), 1);
      setProgress(clamped);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const words = text.split(" ");
  const totalWords = words.length;

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const wordThreshold = idx / totalWords;
        const isHighlighted = progress >= wordThreshold;

        return (
          <span
            key={idx}
            className="transition-colors duration-150 inline"
            style={{
              color: isHighlighted ? activeColor : inactiveColor,
              fontWeight: isHighlighted ? 500 : 400,
            }}
          >
            {word}{" "}
          </span>
        );
      })}
    </p>
  );
}
