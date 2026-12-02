import { useEffect } from "react";

/**
 * Hook Bi-directional Scroll Reveal (Reversible on Scroll Up & Down)
 * Dioptimalkan untuk iOS Safari, Android Chrome, dan Desktop:
 * - Memakai threshold rendah + viewport check fallback agar elemen tinggi tidak terjebak opacity: 0
 * - Mencegah redundant observe via WeakSet
 */
export default function useScrollReveal(active = true) {
  useEffect(() => {
    if (!active || typeof window === "undefined") return;

    const selector =
      ".reveal-on-scroll, .reveal-on-scroll-zoom, .reveal-on-scroll-left, .reveal-on-scroll-right";

    const observed = new WeakSet();

    const syncElementVisibility = (el) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const inView = rect.top < vh - 36 && rect.bottom > 10;
      if (inView) {
        el.classList.add("is-revealed");
      } else {
        el.classList.remove("is-revealed");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
          } else {
            entry.target.classList.remove("is-revealed");
          }
        });
      },
      {
        threshold: [0, 0.04],
        rootMargin: "0px 0px -36px 0px",
      },
    );

    const observeElements = () => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    observeElements();

    // Sync awal untuk elemen yang sudah berada di viewport saat cover ditutup (aman di iOS Safari)
    const rafId = requestAnimationFrame(() => {
      document.querySelectorAll(selector).forEach(syncElementVisibility);
    });

    // Fallback ringan saat scroll selesai / momentum scroll iOS
    let scrollTimer = null;
    const handleScrollSync = () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        document.querySelectorAll(selector).forEach(syncElementVisibility);
      }, 120);
    };
    window.addEventListener("scroll", handleScrollSync, { passive: true });

    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(rafId);
      if (scrollTimer) clearTimeout(scrollTimer);
      window.removeEventListener("scroll", handleScrollSync);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [active]);
}
