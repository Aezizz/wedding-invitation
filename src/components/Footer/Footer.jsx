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
        className="w-full relative aspect-[4/3] min-h-[280px] sm:min-h-[320px] flex flex-col items-center justify-center overflow-hidden bg-cover bg-no-repeat text-center"
        style={{
          backgroundImage: "url('/images/FotoPrewed_5.webp')",
          backgroundPosition: "center 32%",
        }}
      >
        {/* Overlay gelap */}
        <div className="absolute inset-0 bg-black/45 backdrop-blur-[0.5px]" />

        {/* Ornamen Gigi Balang Atas */}
        <img
          src="/images/Gigi balang_atas.webp"
          alt="Ornamen Gigi Balang Atas"
          className="absolute top-0 left-0 w-full z-10 pointer-events-none select-none"
          draggable="false"
        />

        {/* Bunga Kiri (Digeser lebih ke pinggir & dinaikkan sedikit agar teks di bawahnya lega) */}
        <img
          src="/images/Aksesoris_5_crop.webp"
          alt="Bunga Kiri"
          className="absolute -left-9 sm:-left-10 top-[42%] -translate-y-1/2 w-36 sm:w-32 z-10 pointer-events-none select-none animate-sway-flower-tl reveal-on-scroll-left rotate-[10deg]"
          draggable="false"
        />

        {/* Bunga Kanan Bawah */}
        <img
          src="/images/Karangan_Bungan_6_top_crop.webp"
          alt="Bunga Kanan Bawah"
          className="absolute -right-5 sm:-right-6 bottom-3 sm:bottom-5 w-24 sm:w-32 z-10 pointer-events-none select-none animate-sway-flower-br reveal-on-scroll-right"
          draggable="false"
        />

        {/* Konten Teks Penutup (z-20 agar selalu di atas ornamen + padding samping diperlebar) */}
        <div className="relative z-20 flex flex-col items-center text-center pl-14 pr-10 sm:px-16 py-10 sm:py-12 my-auto">
          {/* Judul: RAMA & APSARI */}
          <h2 className="font-serif text-xl sm:text-4xl text-white font-normal tracking-[0.14em] drop-shadow-md mb-2 sm:mb-3 reveal-on-scroll uppercase">
            Rama{" "}
            <span className="font-serif italic font-light lowercase">
              &amp;
            </span>{" "}
            Apsari
          </h2>

          {/* Pesan Terima Kasih (Dibatasi max-w-[235px] di mobile agar aman dari kelopak bunga) */}
          <p className="font-roboto text-[10px] sm:text-[13px] text-white/95 leading-relaxed max-w-[235px] sm:max-w-[330px] drop-shadow-sm reveal-on-scroll reveal-delay-2 font-light">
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
    - Kredit: Atmam Aziz, @redxugar_, & @potretbyidjoel + Logo Instagram
========================================================================= */}
      {/* =========================================================================
    FOOTER BRANDING
    - Background: Background_2.webp
    - Kredit: @meamaziz (JetBrains Mono), @redxugar_, & @potretbyidjoel + Logo Instagram
========================================================================= */}
      {/* =========================================================================
    FOOTER BRANDING
    - Background: Background_2.webp
    - Kredit: @meamaziz (JetBrains Mono), @redxugar_, & @potretbyidjoel + Logo Instagram sebelum username
========================================================================= */}
      <footer
        className="w-full py-10 pb-28 px-6 text-center relative overflow-hidden flex flex-col items-center justify-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('/images/Background_2.webp')",
          backgroundPosition: "center center",
        }}
      >
        <div className="relative z-10 flex flex-col items-center gap-2 reveal-on-scroll">
          {/* Baris 1: Developer (@meamaziz dengan JetBrains Mono) */}
          <a
            href="https://instagram.com/meamaziz"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="group flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-[11px] tracking-[0.18em] text-white/95 hover:text-white uppercase font-medium drop-shadow-sm transition-all duration-300"
            aria-label="Instagram Atmam Aziz"
          >
            <span>Crafted &amp; Developed By</span>
            <span className="inline-flex items-center gap-1 font-semibold text-white group-hover:text-[black] transition-colors">
              <svg
                className="w-3.5 h-3.5 fill-none stroke-current stroke-[1.8] shrink-0 group-hover:scale-110 transition-transform"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              MEAMAZIZ
            </span>
          </a>

          {/* Baris 2: Visual Designer */}
          <a
            href="https://instagram.com/redxugar_"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-[11px] tracking-[0.2em] text-white/85 hover:text-white uppercase transition-all duration-300"
            aria-label="Instagram Redxugar"
          >
            <span>Visual Design By</span>
            <span className="inline-flex items-center gap-1 font-semibold text-white group-hover:text-[black] transition-colors">
              <svg
                className="w-3.5 h-3.5 fill-none stroke-current stroke-[1.8] opacity-85 shrink-0 group-hover:opacity-100 group-hover:scale-110 transition-all"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              REDXUGAR_
            </span>
          </a>

          {/* Baris 3: Photographer */}
          <a
            href="https://instagram.com/potretbyidjoel"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-[11px] tracking-[0.2em] text-white/85 hover:text-white uppercase transition-all duration-300"
            aria-label="Instagram Potretbyidjoel"
          >
            <span>Photography By</span>
            <span className="inline-flex items-center gap-1 font-semibold text-white group-hover:text-[black] transition-colors">
              <svg
                className="w-3.5 h-3.5 fill-none stroke-current stroke-[1.8] opacity-85 shrink-0 group-hover:opacity-100 group-hover:scale-110 transition-all"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              POTRETBYIDJOEL
            </span>
          </a>
        </div>
      </footer>
    </div>
  );
}
