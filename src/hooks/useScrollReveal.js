import { useEffect } from "react";

/**
 * Hook Bi-directional Scroll Reveal (Reversible on Scroll Up & Down)
 * - Scroll ke bawah -> elemen masuk viewport -> muncul halus (.is-revealed ditambahkan)
 * - Scroll ke atas -> elemen keluar viewport -> reset/tersembunyi lagi (.is-revealed dihapus)
 * - Scroll kembali ke bawah -> memutar animasi ulang ("seperti me-refresh")
 */
export default function useScrollReveal(active = true) {
  useEffect(() => {
    if (!active || typeof window === "undefined") return;

    const selector =
      ".reveal-on-scroll, .reveal-on-scroll-zoom, .reveal-on-scroll-left, .reveal-on-scroll-right";

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
          } else {
            // Ketika elemen keluar dari pandangan (baik saat scroll ke atas atau ke bawah),
            // hapus class is-revealed agar mereset dan memicu animasi ulang saat masuk lagi
            entry.target.classList.remove("is-revealed");
          }
        });
      },
      {
        threshold: 0.15,
        // Root margin negatif bawah (-65px) memastikan elemen sudah benar-benar masuk
        // dan terlihat oleh pandangan mata pengguna sebelum animasi dipicu.
        rootMargin: "0px 0px -30px 0px",
      },
    );

    const observeElements = () => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((el) => observer.observe(el));
    };

    observeElements();

    // Re-observe jika ada perubahan DOM dinamis (misal tab berganti)
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [active]);
}
