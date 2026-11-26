import React, { useRef, useState, useEffect } from "react";

/**
 * Komponen Animasi: Scroll Reveal / Text Reveal
 * Efek: Elemen meluncur halus ke atas (slide up) + memudar masuk (fade in) + unblur
 * saat elemen masuk ke viewport layar saat di-scroll.
 */
export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 750,
  yOffset = 20,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -30px 0px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : `translateY(${yOffset}px)`,
        filter: isVisible ? "blur(0px)" : "blur(3px)",
        transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, filter ${duration}ms ease-out ${delay}ms`,
        willChange: "opacity, transform, filter",
      }}
    >
      {children}
    </div>
  );
}
