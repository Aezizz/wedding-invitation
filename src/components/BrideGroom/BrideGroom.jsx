import React from "react";
import { weddingData } from "../../data/weddingData";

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

              {/* Terjemahan Ayat (Animasi Fade In/Out satu blok teks utuh) */}
              <p className="font-roboto text-xs sm:text-[13px] font-normal text-[#1e293b] leading-relaxed mb-6 sm:mb-8 w-full px-2 sm:px-4 reveal-on-scroll">
                Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan
                pasangan-pasangan untukmu dari jenismu sendiri, agar kamu
                cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di
                antaramu rasa kasih dan sayang.
              </p>

              {/* Sumber Ayat (Font Roboto) */}
              <p className="font-roboto font-semibold text-[#1e293b] text-xs sm:text-sm tracking-wider reveal-on-scroll">
                QS. Ar-Rum: 21
              </p>
            </div>

            {/* Bunga Kiri (Sisi Kiri Frame — Smooth Sway) */}
            <img
              src="/images/Aksesoris_5_crop.webp"
              alt="Bunga Sisi Kiri"
              className="absolute z-30 pointer-events-none select-none animate-sway-flower-tl"
              draggable="false"
              style={{
                width: "42%",
                left: "-12%",
                top: "2%",
              }}
            />

            {/* Bunga Kanan Bawah (Smooth Sway) */}
            <img
              src="/images/Bunga_Corner.webp"
              alt="Bunga Kanan Bawah"
              className="absolute z-30 pointer-events-none select-none animate-sway-flower-br"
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
            1. HEADING: "Pasangan Mempelai" (Bi-directional Scroll Reveal)
        ===================================================================== */}
        <div className="relative z-20 text-center mt-10 mb-12 reveal-on-scroll">
          <h2 className="font-serif text-2xl sm:text-4xl text-[#1e293b] font-medium tracking-wide">
            Pasangan Mempelai
          </h2>
        </div>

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
            className="absolute top-100 -translate-y-1/2 -left-4 sm:-left-5 w-28 sm:w-36 z-30 pointer-events-none select-none animate-sway-flower-center reveal-on-scroll-left"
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
              KARTU 1: Mempelai Pria (Rama)
              Animasi berurutan smooth (Object-by-Object):
              1. Frame
              2. Foto
              3. Tulisan dari atas ke bawah (Nama -> Orang Tua -> Sosmed)
              4. Aksesoris Bunga (Janur Kuning)
          ------------------------------------------------------------------- */}
          <div className="relative w-full">
            {/* Urutan 4: Aksesoris Bunga / Janur Kuning Aksesoris_2 (Top-Right) */}
            <img
              src="/images/Aksesoris_2.webp"
              alt="Janur Kuning"
              className="absolute -top-40 -right-48 w-100 sm:w-44 z-30 pointer-events-none select-none reveal-on-scroll-zoom reveal-delay-5"
            />

            {/* Base Frame: Frame_4_crop.webp */}
            <div className="relative z-20 w-full">
              {/* Urutan 1: Frame muncul pertama */}
              <img
                src="/images/Frame_4_crop.webp"
                alt="Frame Mempelai Pria"
                className="w-full h-auto block drop-shadow-lg reveal-on-scroll-zoom"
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
                {/* Urutan 2: Foto Bulat */}
                <div className="w-36 h-36 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-white shadow-md mb-2.5 bg-white reveal-on-scroll-zoom reveal-delay-1">
                  <img
                    src={groom.photo}
                    alt={groom.fullName}
                    className="w-full h-full object-cover"
                    style={{
                      transform: "scale(1.4)", // Semakin besar angkanya, semakin zoom (misal: 1.2 s/d 1.8)
                      transformOrigin: "92% 45%", // Atur titik fokus zoom (X% Y%) -> 20% artinya fokus ke area atas (wajah)
                    }}
                  />
                </div>

                {/* Urutan 3: Tulisan dari atas ke bawah */}
                {/* 3a. Nama Lengkap */}
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1e293b] tracking-wide mb-1 reveal-on-scroll reveal-delay-2">
                  {groom.fullName}
                </h3>

                {/* 3b. Info Orang Tua */}
                <p className="font-serif text-[11px] sm:text-xs text-[#334155] leading-relaxed max-w-xs reveal-on-scroll reveal-delay-3">
                  Putra pertama dari {groom.fatherName} dan {groom.motherName}
                </p>

                {/* 3c. Turut Mengundang */}
                {groom.turutMengundang && (
                  <p className="font-serif text-[10px] sm:text-[11px] text-[#475569] mt-1 italic reveal-on-scroll reveal-delay-3">
                    Yang turut mengundang : {groom.turutMengundang}
                  </p>
                )}

                {/* 3d. Instagram Pill Badge */}
                {groom.instagram && (
                  <a
                    href={`https://instagram.com/${groom.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 px-4 py-1.5 rounded-full bg-[#cbd5e1]/70 hover:bg-[#cbd5e1] text-[#334155] text-[11px] font-medium tracking-wide transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95 reveal-on-scroll reveal-delay-4"
                  >
                    <svg
                      className="w-3.5 h-3.5 fill-current"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    <span>@{groom.instagram}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* -------------------------------------------------------------------
              KARTU 2: Mempelai Wanita (Apsari)
              Animasi berurutan smooth (Object-by-Object):
              1. Frame
              2. Foto
              3. Tulisan dari atas ke bawah (Nama -> Orang Tua -> Sosmed)
              4. Aksesoris Bunga (Bunga Kiri Bawah & Bunga Kanan Atas)
          ------------------------------------------------------------------- */}
          <div className="relative w-full">
            {/* Urutan 4a: Karangan_Bungan_6_crop (Bunga Kanan Atas) */}
            <img
              src="/images/Karangan_Bungan_6_crop.webp"
              alt="Bunga Kanan Atas"
              className="absolute -top-12 -right-8 w-28 sm:w-36 z-30 pointer-events-none select-none animate-sway-flower-tr reveal-on-scroll-right reveal-delay-5"
            />

            {/* Urutan 4b: Aksesoris_5 (Bunga Kiri Bawah) */}
            <img
              src="/images/Aksesoris_5.webp"
              alt="Bunga Kiri Bawah"
              className="absolute -bottom-1 -left-30 w-80 sm:w-40 z-30 pointer-events-none select-none animate-sway-flower-bl reveal-on-scroll-left reveal-delay-5"
            />

            {/* Base Frame: Frame_4_crop.webp */}
            <div className="relative z-20 w-full mb-30">
              {/* Urutan 1: Frame muncul pertama */}
              <img
                src="/images/Frame_4_crop.webp"
                alt="Frame Mempelai Wanita"
                className="w-full h-auto block drop-shadow-lg reveal-on-scroll-zoom"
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
                {/* Urutan 2: Foto Bulat */}
                <div className="w-36 h-36 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-white shadow-md mb-2.5 bg-white reveal-on-scroll-zoom reveal-delay-1">
                  <img
                    src={bride.photo}
                    alt={bride.fullName}
                    className="w-full h-full object-cover"
                    style={{
                      transform: "scale(1.65)", // Perbesar zoom ke wajah (coba antara 1.5 - 1.8)
                      transformOrigin: "50% 30%", // X% (Kiri-Kanan) | Y% (Atas-Bawah)
                    }}
                  />
                </div>

                {/* Urutan 3: Tulisan dari atas ke bawah */}
                {/* 3a. Nama Lengkap */}
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1e293b] tracking-wide mb-1 reveal-on-scroll reveal-delay-2">
                  {bride.fullName}
                </h3>

                {/* 3b. Info Orang Tua */}
                <p className="font-serif text-[11px] sm:text-xs text-[#334155] leading-relaxed max-w-xs reveal-on-scroll reveal-delay-3">
                  Putri pertama dari {bride.fatherName} dan {bride.motherName}
                </p>

                {/* 3c. Turut Mengundang */}
                {bride.turutMengundang && (
                  <p className="font-serif text-[10px] sm:text-[11px] text-[#475569] mt-1 italic reveal-on-scroll reveal-delay-3">
                    Yang turut mengundang : {bride.turutMengundang}
                  </p>
                )}

                {/* 3d. Instagram Pill Badge */}
                {bride.instagram && (
                  <a
                    href={`https://instagram.com/${bride.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 px-4 py-1.5 rounded-full bg-[#cbd5e1]/70 hover:bg-[#cbd5e1] text-[#334155] text-[11px] font-medium tracking-wide transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95 reveal-on-scroll reveal-delay-4"
                  >
                    <svg
                      className="w-3.5 h-3.5 fill-current"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    <span>@{bride.instagram}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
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
