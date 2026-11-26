import React from "react";
import { weddingData } from "../../data/weddingData";
import ScrollHighlightText from "../Animations/ScrollHighlightText";
import ScrollReveal from "../Animations/ScrollReveal";

export default function BrideGroom() {
  const { groom, bride } = weddingData.couple;

  return (
    <>
      {/* =========================================================================
          SECTION 1: Ayat Suci Al-Qur'an (New Simple Theme)
          Background: Background_1.webp (krem)
          Bingkai: Frame_1.webp (bingkai biru renda putih)
          Bunga: Bunga_Corner.webp (sudut kiri atas di-rotate 180 & kanan bawah)
      ========================================================================= */}
      <section
        className="min-h-screen w-full relative flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden py-8"
        style={{ backgroundImage: "url('/images/Background_1.webp')" }}
      >
        {/* Kontainer Bingkai Ayat: Mengatur lebar maksimal (max-w-[420px]) dan padding samping (px-3) */}
        <div className="relative z-10 w-full max-w-[420px] px-3 flex items-center justify-center reveal-on-scroll-zoom">
          <div className="relative w-full">
            {/* Layer 1: Frame_1.webp (Bingkai Berombak Biru) */}
            <img
              src="/images/Frame_1.webp"
              alt="Bingkai Ayat Suci"
              className="w-full h-auto block relative z-10 drop-shadow-xl"
              draggable="false"
            />

            {/* Layer 2: Teks overlay di dalam Frame_1 */}
            <div
              className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center"
              style={{ padding: "18% 14%" }}
            >
              {/* Teks Arab (Font Amiri Quran) - Jarak bawah diatur oleh mb-6 sm:mb-8 */}
              <p
                className="font-amiri text-[#1e293b] text-xl sm:text-xl font-normal leading-[2.2] sm:leading-[2.4] w-full text-center mb-6 sm:mb-8 reveal-on-scroll"
                style={{ direction: "rtl" }}
              >
                وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا
                لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
              </p>

              {/* Terjemahan Ayat (Animasi Opsi 2: Scrubbed Text Highlight) */}
              <ScrollHighlightText
                text="Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."
                className="font-roboto text-xs sm:text-[13px] font-normal leading-relaxed mb-6 sm:mb-8 w-full px-2 sm:px-4 reveal-on-scroll"
                activeColor="#1e293b"
                inactiveColor="rgba(51, 65, 85, 0.25)"
              />

              {/* Sumber Ayat (Font Roboto) */}
              <p className="font-roboto font-semibold text-[#1e293b] text-xs sm:text-sm tracking-wider reveal-on-scroll">
                QS. Ar-Rum: 21
              </p>
            </div>

            {/* Bunga Kiri Atas (Rotated 180 & Sway) */}
            <img
              src="/images/Aksesoris_5.webp"
              alt="Bunga Kiri Atas"
              className="absolute z-30 pointer-events-none select-none animate-sway-flower-tl drop-shadow-md rotate-195"
              draggable="false"
              style={{
                width: "80%",
                left: "-10%",
                top: "-43%",
              }}
            />

            {/* Bunga Kanan Bawah (Sway) */}
            <img
              src="/images/Bunga_Corner.webp"
              alt="Bunga Kanan Bawah"
              className="absolute z-30 pointer-events-none select-none animate-sway-flower-br drop-shadow-md"
              draggable="false"
              style={{
                width: "30%",
                right: "-3%",
                bottom: "-2%",
              }}
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: Pasangan Mempelai (New Simple Theme)
          Background: Background_2.webp (Wallpaper biru bermotif)
          Borders: Gigi balang_atas.webp & Gigi balang_bawah.webp
          Cards: Frame_4_crop.webp (Kartu Rama & Kartu Apsari tanpa ghost padding)
      ========================================================================= */}
      <section
        id="bride-groom"
        className="w-full relative overflow-hidden bg-cover bg-top bg-no-repeat pt-14 pb-16 px-4 flex flex-col items-center"
        style={{ backgroundImage: "url('/images/Background_2.webp')" }}
      >
        {/* Ornamen Gigi Balang Atas */}
        <img
          src="/images/Gigi balang_atas.webp"
          alt="Ornamen Atas"
          className="absolute top-0 left-0 w-full z-10 pointer-events-none select-none"
        />

        {/* =====================================================================
            1. HEADING: "Pasangan Mempelai" (Animasi Opsi 1: Scroll Reveal)
        ===================================================================== */}
        <ScrollReveal delay={100} yOffset={28} className="relative z-20 text-center mt-10 mb-12">
          <h2 className="font-serif text-2xl sm:text-4xl text-[#1e293b] font-medium tracking-wide">
            Pasangan Mempelai
          </h2>
        </ScrollReveal>

        {/* =====================================================================
            2. CONTAINER KARTU MEMPELAI (RAMA & APSARI)
            - Lebar frame: max-w-[400px] (bisa diubah: max-w-[380px] s/d max-w-[440px])
            - Jarak samping (kiri-kanan): px-2 sm:px-4
            - Jarak antar kartu (Rama & Apsari): gap-10 (bisa diubah: gap-6, gap-8, gap-12)
            - Jarak bawah section: mb-8
        ===================================================================== */}
        <div className="relative z-20 w-full max-w-[400px] px-2 sm:px-4 flex flex-col gap-50 mb-8">
          {/* ===================================================================
              BUNGA KIRI TENGAH (Tepat Di Antara Kartu 1 & Kartu 2)
              - Menggunakan top-1/2 -translate-y-1/2 agar otomatis 100% di tengah-tengah
              - Posisi horizontal: -left-3 sm:-left-5
              - Lebar bunga: w-28 sm:w-36
              - Geser naik/turun jika perlu: ganti top-1/2 (misal top-[48%] atau top-[52%])
          =================================================================== */}
          <img
            src="/images/Karangan_Bunga_3_crop.webp"
            alt="Bunga Kiri Tengah"
            className="absolute top-100 -translate-y-1/2 -left-4 sm:-left-5 w-28 sm:w-36 z-30 pointer-events-none select-none -scale-x-100 drop-shadow-md"
          />

          {/* ===================================================================
              SIMBOL "&" DI TENGAH-TENGAH ANTARA KARTU 1 & KARTU 2
              - Otomatis pas di tengah: top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
              - Ukuran teks: text-3xl sm:text-4xl (bisa diganti text-2xl s/d text-5xl)
              - Warna teks: text-white/90 (bisa diganti text-accent, text-[#1e293b], dll)
          =================================================================== */}
          <div className="absolute top-135 left-1/2 -translate-x-1/2 -translate-y-1/2 z-25 pointer-events-none select-none text-center reveal-on-scroll-zoom">
            <span className="font-serif italic text-8xl sm:text-4xl text-white/90 drop-shadow-md font-normal leading-none block">
              &
            </span>
          </div>

          {/* -------------------------------------------------------------------
              KARTU 1: Mempelai Pria (Rama) — Animasi Opsi 1: Scroll Reveal
          ------------------------------------------------------------------- */}
          <ScrollReveal delay={150} yOffset={30} className="relative w-full">
            {/* Janur Kuning Aksesoris_2 (Top-Right) */}
            <img
              src="/images/Aksesoris_2.webp"
              alt="Janur Kuning"
              className="absolute -top-40 -right-48 w-100 sm:w-44 z-30 pointer-events-none select-none drop-shadow-md"
            />

            {/* Base Frame: Frame_4_crop.webp (Presisi tanpa ruang kosong di atas/bawah) */}
            <div className="relative z-20 w-full">
              <img
                src="/images/Frame_4_crop.webp"
                alt="Frame Mempelai Pria"
                className="w-full h-auto block drop-shadow-lg"
              />

              {/* Konten Mempelai Pria: Bebas diatur padding atas, samping, dan bawah */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center text-center"
                style={{
                  paddingTop: "1%", // Jarak dari lengkungan atas frame ke foto
                  paddingBottom: "1%", // Jarak dari tombol IG ke lengkungan bawah frame
                  paddingLeft: "10%", // Jarak batas sisi kiri
                  paddingRight: "10%", // Jarak batas sisi kanan
                }}
              >
                {/* Foto Bulat - Diameter diatur oleh w-24 h-24 (atau w-28 h-28) */}
                <div className="w-36 h-36  sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-white shadow-md mb-2.5 bg-white">
                  <img
                    src={groom.photo}
                    alt={groom.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Nama Lengkap - Ukuran diatur oleh text-lg sm:text-xl */}
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1e293b] tracking-wide mb-1">
                  {groom.fullName}
                </h3>

                {/* Info Orang Tua - Ukuran font diatur oleh text-[11px] sm:text-xs */}
                <p className="font-serif text-[11px] sm:text-xs text-[#334155] leading-relaxed max-w-xs">
                  Putra pertama dari {groom.motherName} dan {groom.fatherName}
                </p>

                {/* Turut Mengundang */}
                {groom.turutMengundang && (
                  <p className="font-serif text-[10px] sm:text-[11px] text-[#475569] mt-1 italic">
                    Yang turut mengundang : {groom.turutMengundang}
                  </p>
                )}

                {/* Instagram Pill Badge */}
                {groom.instagram && (
                  <a
                    href={`https://instagram.com/${groom.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 px-4 py-1 rounded-full bg-[#cbd5e1]/70 hover:bg-[#cbd5e1] text-[#334155] text-[11px] font-medium tracking-wide transition-colors flex items-center gap-1 shadow-xs cursor-pointer active:scale-95"
                  >
                    <span>@{groom.instagram}</span>
                  </a>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* -------------------------------------------------------------------
              KARTU 2: Mempelai Wanita (Apsari) — Animasi Opsi 1: Scroll Reveal
          ------------------------------------------------------------------- */}
          <ScrollReveal delay={150} yOffset={30} className="relative w-full">
            {/* Aksesoris_5 (Bunga Kiri Bawah) */}
            <img
              src="/images/Aksesoris_5.webp"
              alt="Bunga Kiri Bawah"
              className="absolute -bottom-1 -left-30 w-80 sm:w-40 rotate-[8deg] origin-bottom z-30 pointer-events-none select-none"
            />

            {/* Base Frame: Frame_4_crop.webp */}
            <div className="relative z-20 w-full mb-30">
              <img
                src="/images/Frame_4_crop.webp"
                alt="Frame Mempelai Wanita"
                className="w-full h-auto block drop-shadow-lg"
              />

              {/* Konten Mempelai Wanita: Bebas diatur padding atas, samping, dan bawah */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center text-center"
                style={{
                  paddingTop: "12%", // Jarak dari lengkungan atas frame ke foto
                  paddingBottom: "12%", // Jarak dari tombol IG ke lengkungan bawah frame
                  paddingLeft: "10%", // Jarak batas sisi kiri
                  paddingRight: "10%", // Jarak batas sisi kanan
                }}
              >
                {/* Foto Bulat */}
                <div className="w-36 h-36 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-white shadow-md mb-2.5 bg-white">
                  <img
                    src={bride.photo}
                    alt={bride.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Nama Lengkap */}
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1e293b] tracking-wide mb-1">
                  {bride.fullName}
                </h3>

                {/* Info Orang Tua */}
                <p className="font-serif text-[11px] sm:text-xs text-[#334155] leading-relaxed max-w-xs">
                  Putri pertama dari {bride.motherName} dan {bride.fatherName}
                </p>

                {/* Turut Mengundang */}
                {bride.turutMengundang && (
                  <p className="font-serif text-[10px] sm:text-[11px] text-[#475569] mt-1 italic">
                    Yang turut mengundang : {bride.turutMengundang}
                  </p>
                )}

                {/* Instagram Pill Badge */}
                {bride.instagram && (
                  <a
                    href={`https://instagram.com/${bride.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 px-4 py-1 rounded-full bg-[#cbd5e1]/70 hover:bg-[#cbd5e1] text-[#334155] text-[11px] font-medium tracking-wide transition-colors flex items-center gap-1 shadow-xs cursor-pointer active:scale-95"
                  >
                    <span>@{bride.instagram}</span>
                  </a>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Ornamen Gigi Balang Bawah */}
        <img
          src="/images/Gigi balang_bawah.webp"
          alt="Ornamen Bawah"
          className="absolute bottom-0 left-0 w-full z-10 pointer-events-none select-none"
        />
      </section>
    </>
  );
}
