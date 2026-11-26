import React, { useRef, useState, useEffect } from "react";

/**
 * Komponen Animasi: Bi-directional Scroll Reveal (Reversible on Scroll Up & Down)
 * Efek:
 * - Scroll ke bawah -> muncul halus (opacity 1, translateY 0, scale 1)
 * - Scroll ke atas keluar layar -> reset tersembunyi lagi (seperti refresh)
 * - Scroll balik ke bawah -> animasi berulang secara dinamis
 */
export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 650,
  yOffset = 26,
  scale = 0.97,
  once = false, // false: reversible on scroll up & down
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else if (!once) {
          // Ketika keluar dari viewport (scroll ke atas atau ke bawah), reset state
          setIsVisible(false);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -25px 0px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "translateY(0) scale(1)"
          : `translateY(${yOffset}px) scale(${scale})`,
        filter: isVisible ? "blur(0px)" : "blur(2.5px)",
        transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, filter ${duration}ms ease-out ${delay}ms`,
        willChange: "opacity, transform, filter",
      }}
    >
      {children}
    </div>
  );
}
