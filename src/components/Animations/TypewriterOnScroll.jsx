import React, { useRef, useState, useEffect } from "react";

/**
 * Komponen Animasi: Typewriter on Scroll
 * Efek: Teks mengetik otomatis huruf demi huruf begitu elemen masuk ke viewport saat di-scroll.
 * Dilengkapi kursor ketik emas yang berkedip dan otomatis menghilang saat teks selesai.
 */
export default function TypewriterOnScroll({
  text,
  className = "",
  speed = 30,
  delay = 200,
  cursor = true,
}) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isTyping && !isDone) {
          setIsTyping(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isTyping, isDone]);

  useEffect(() => {
    if (!isTyping) return;

    let timeoutId;
    let charIndex = 0;

    const startTyping = () => {
      const interval = setInterval(() => {
        if (charIndex <= text.length) {
          setDisplayedText(text.slice(0, charIndex));
          charIndex++;
        } else {
          clearInterval(interval);
          setIsDone(true);
        }
      }, speed);

      return () => clearInterval(interval);
    };

    timeoutId = setTimeout(startTyping, delay);
    return () => clearTimeout(timeoutId);
  }, [isTyping, text, speed, delay]);

  return (
    <span ref={ref} className={className}>
      {displayedText}
      {cursor && !isDone && isTyping && (
        <span className="inline-block w-[2px] h-[1em] bg-accent ml-0.5 align-middle animate-pulse" />
      )}
    </span>
  );
}
