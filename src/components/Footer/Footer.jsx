export default function Footer() {
  return (
    <div className="w-full relative flex flex-col">
      {/* =========================================================================
          BAGIAN PENUTUP (CLOSING BANNER)
          - Background: FotoPrewed_5.webp
          - Ornamen Atas: Gigi balang_atas.webp
          - Ornamen Bawah: Gigi balang_bawah.webp
          - Bunga Kiri: Aksesoris_5_crop.webp
          - Bunga Kanan Bawah: Karangan_Bungan_6_top_crop.webp
      ========================================================================= */}
      <section
        className="w-full relative min-h-[440px] sm:min-h-[480px] flex flex-col items-center justify-center overflow-hidden bg-cover bg-no-repeat text-center"
        style={{
          backgroundImage: "url('/images/FotoPrewed_5.webp')",
          backgroundPosition: "center 28%",
        }}
      >
        {/* Overlay gelap agar foto tetap terlihat sekaligus teks putih terbaca jelas */}
        <div className="absolute inset-0 bg-black/45 backdrop-blur-[0.5px]" />

        {/* Ornamen Gigi Balang Atas */}
        <img
          src="/images/Gigi balang_atas.webp"
          alt="Ornamen Gigi Balang Atas"
          className="absolute top-0 left-0 w-full z-10 pointer-events-none select-none"
          draggable="false"
        />

        {/* Bunga Kiri (Aksesoris_5_crop.webp) */}
        <img
          src="/images/Aksesoris_5_crop.webp"
          alt="Bunga Kiri"
          className="absolute -left-6 sm:-left-8 top-[36%] -translate-y-1/2 w-32 sm:w-40 z-20 pointer-events-none select-none animate-sway-flower-tl reveal-on-scroll-left"
          draggable="false"
        />

        {/* Bunga Kanan Bawah (Hanya bagian atas dari Karangan_Bungan_6_crop) */}
        <img
          src="/images/Karangan_Bungan_6_top_crop.webp"
          alt="Bunga Kanan Bawah"
          className="absolute -right-4 sm:-right-6 bottom-4 sm:bottom-6 w-28 sm:w-36 z-20 pointer-events-none select-none animate-sway-flower-br reveal-on-scroll-right"
          draggable="false"
        />

        {/* Konten Teks Penutup */}
        <div className="relative z-20 flex flex-col items-center text-center px-8 sm:px-12 py-24 sm:py-28 my-auto">
          {/* Judul: RAMA & APSARI */}
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-[0.14em] drop-shadow-md mb-4 reveal-on-scroll uppercase">
            Rama <span className="font-serif italic font-light lowercase">&amp;</span> Apsari
          </h2>

          {/* Pesan Terima Kasih */}
          <p className="font-roboto text-xs sm:text-[13px] text-white/95 leading-relaxed max-w-[280px] sm:max-w-xs drop-shadow-sm reveal-on-scroll reveal-delay-2 font-light">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami, apabila
            Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas
            kehadiran dan doa restunya, kami mengucapkan terima kasih.
          </p>
        </div>

        {/* Ornamen Gigi Balang Bawah */}
        <img
          src="/images/Gigi balang_bawah.webp"
          alt="Ornamen Gigi Balang Bawah"
          className="absolute bottom-0 left-0 w-full z-10 pointer-events-none select-none"
          draggable="false"
        />
      </section>

      {/* =========================================================================
          FOOTER BRANDING
          - Background: Background_2.webp (bagian tengah saja)
          - Teks: MADE WITH REDXUGAR
          - Logo: Instagram & X (Twitter) yang bisa di-klik
      ========================================================================= */}
      <footer
        className="w-full py-10 pb-28 px-6 text-center relative overflow-hidden flex flex-col items-center justify-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('/images/Background_2.webp')",
          backgroundPosition: "center center",
        }}
      >
        <div className="relative z-10 flex flex-col items-center gap-4 reveal-on-scroll">
          {/* Teks MADE WITH REDXUGAR */}
          <p className="font-serif text-[11px] sm:text-xs tracking-[0.25em] text-white/95 uppercase font-medium drop-shadow-sm">
            MADE WITH REDXUGAR
          </p>

          {/* Social Icons: Instagram & X */}
          <div className="flex items-center justify-center gap-6">
            {/* Instagram Link */}
            <a
              href="https://instagram.com/redxugar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/85 hover:text-white transition-all duration-300 hover:scale-115 active:scale-95 cursor-pointer p-1"
              aria-label="Instagram Redxugar"
            >
              <svg
                className="w-5 h-5 fill-none stroke-current stroke-[1.8]"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* X (Twitter) Link */}
            <a
              href="https://x.com/redxugar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/85 hover:text-white transition-all duration-300 hover:scale-115 active:scale-95 cursor-pointer p-1"
              aria-label="X Redxugar"
            >
              <svg
                className="w-4.5 h-4.5 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
