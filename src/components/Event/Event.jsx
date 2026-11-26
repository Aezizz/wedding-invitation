import React, { useState } from "react";
import { weddingData } from "../../data/weddingData";
import Countdown from "./Countdown";
import TypewriterOnScroll from "../Animations/TypewriterOnScroll";

export default function Event() {
  const { akad, resepsi } = weddingData.events;

  // activeTab: 0 = Akad Nikah, 1 = Resepsi
  const [activeTab, setActiveTab] = useState(0);

  const eventCards = [akad, resepsi];
  const currentEvent = eventCards[activeTab];

  return (
    // =========================================================================
    // SECTION EVENT: Save the Date + Rangkaian Acara
    // Background: Background_1.webp (krem)
    // =========================================================================
    <section
      id="event"
      className="w-full relative overflow-hidden flex flex-col items-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/Background_1.webp')" }}
    >
      {/* =========================================================================
          1. BANNER SAVE THE DATE & COUNTDOWN
          Background foto: FotoPrewed_11.webp (bg-top agar atap rumah terlihat utuh)
          pt-12 / pb-20 = proporsi banner agar pas dengan sample designer
      ========================================================================= */}
      <div
        className="w-full relative pt-12 pb-20 px-4 bg-cover bg-top overflow-hidden flex flex-col items-center shadow-md"
        style={{
          backgroundImage: "url('/images/FotoPrewed_11.webp')",
          backgroundPosition: "center top",
        }}
      >
        {/* Overlay lembut agar atap genteng tetap terlihat jelas */}
        <div className="absolute inset-0 bg-black/25 backdrop-blur-[0.5px]" />

        <div className="relative z-10 flex flex-col items-center text-center w-full">
          {/* Judul "Save the Date" — font-serif tegak sesuai sample designer */}
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-wide drop-shadow-md mb-8 reveal-on-scroll">
            Save the Date
          </h2>

          {/* Countdown Timer — maxWidth mengontrol lebar kotak (ubah di sini) */}
          <Countdown maxWidth="max-w-[360px]" className="reveal-on-scroll" />
        </div>
      </div>

      {/* =========================================================================
          2. RANGKAIAN ACARA: Karangan Bunga Atas + Frame Card
      ========================================================================= */}
      <div className="relative w-full flex flex-col items-center pb-20">
        {/* KARANGAN BUNGA ATAS
            -mb-14 sm:-mb-18 = overlap ke bawah agar nempel ke frame
            w-full max-w-[440px] = lebar garland (ubah max-w untuk resize) */}
        <div className="w-full max-w-[440px] relative z-20 pointer-events-none select-none -mb-18 sm:-mb-18 top-0 reveal-on-scroll">
          <img
            src="/images/Karangan_Bunga_5_top.webp"
            alt="Karangan Bunga Atas"
            className="w-full h-auto block animate-sway-garland drop-shadow-md "
            draggable="false"
          />
        </div>

        {/* FRAME CARD CONTAINER
            max-w-[400px] = lebar frame (ubah untuk resize)
            px-3 = padding kiri-kanan */}
        <div className="relative z-10 w-full max-w-[400px] px-3 reveal-on-scroll-zoom">
          <div className="relative w-full">
            {/* Frame dekoratif (Frame_4_crop.webp) */}
            <img
              src="/images/Frame_4_crop.webp"
              alt="Bingkai Rangkaian Acara"
              className="w-full h-auto block drop-shadow-xl select-none"
              draggable="false"
            />

            {/* CONTENT OVERLAY di atas frame
                paddingTop/Bottom = jarak konten dari tepi frame (atas/bawah)
                paddingLeft/Right = jarak konten dari tepi frame (kiri/kanan) */}
            <div
              className="absolute inset-0 z-20 flex flex-col items-center justify-between text-center"
              style={{
                paddingTop: "14%",
                paddingBottom: "12%",
                paddingLeft: "8%",
                paddingRight: "8%",
              }}
            >
              {/* TAB PILLS: Akad Nikah | Resepsi
                  gap-2 = jarak antar tab | py-1.5 px-3 = ukuran tab */}
              <div className="flex gap-2 w-full max-w-[280px] justify-center mb-1">
                {eventCards.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`flex-1 py-1.5 px-3 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer shadow-xs flex items-center justify-center gap-1.5 ${
                      activeTab === idx
                        ? "bg-[#3b5368] text-white shadow-md scale-102"
                        : "bg-white/60 hover:bg-white/80 text-[#475569] border border-[#3b5368]/20"
                    }`}
                  >
                    <span>{idx === 0 ? "💍" : "🥂"}</span>
                    <span>{idx === 0 ? "Akad Nikah" : "Resepsi"}</span>
                  </button>
                ))}
              </div>

              {/* DETAIL ACARA (berubah sesuai tab aktif) */}
              <div className="w-full flex flex-col items-center text-center my-auto">
                {/* Badge nomor acara */}
                <div className="w-7 h-7 rounded-full bg-[#3b5368]/10 text-[#3b5368] border border-[#3b5368]/25 flex items-center justify-center mb-1.5 font-serif italic text-xs font-bold">
                  {currentEvent.number}
                </div>

                {/* Judul acara */}
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1e293b] tracking-wide mb-1.5">
                  {currentEvent.title}
                </h3>

                {/* Tanggal */}
                <div className="flex items-center gap-1.5 font-roboto text-xs sm:text-[13px] font-medium text-[#334155] mb-1">
                  <span>🗓️</span>
                  <span>
                    {currentEvent.dayName}, {currentEvent.dateFormatted}
                  </span>
                </div>

                {/* Waktu */}
                <div className="flex items-center gap-1.5 font-roboto text-xs text-[#475569] mb-2">
                  <span>⏰</span>
                  <span>{currentEvent.time}</span>
                </div>

                {/* Garis pemisah */}
                <div className="w-16 h-[1px] bg-[#3b5368]/20 my-1" />

                {/* Nama venue — Animasi Opsi 3: Typewriter on Scroll */}
                <p className="font-roboto text-xs sm:text-[13px] font-semibold text-[#1e293b] mt-1.5">
                  <TypewriterOnScroll key={currentEvent.venue} text={currentEvent.venue} speed={30} />
                </p>

                {/* Alamat — Animasi Opsi 3: Typewriter on Scroll */}
                <p className="font-roboto text-[11px] sm:text-xs text-[#475569] mt-0.5 max-w-[280px] leading-relaxed line-clamp-2">
                  <TypewriterOnScroll key={currentEvent.address} text={currentEvent.address} speed={20} delay={350} />
                </p>
                <span>
                  <p className="font-roboto font-bold text-[15px] sm:text-xs text-[#475569] mt-0.5 max-w-[280px] leading-relaxed line-clamp-2">
                    NOTED: KHUSUS KELUARGA
                  </p>
                </span>
              </div>

              {/* ACTION BUTTONS
                  gap-2 = jarak antar tombol | mt-2 = jarak dari konten di atas */}
              <div className="flex flex-col w-full gap-2 mt-2">
                {/* Tombol Google Maps */}
                <a
                  href={currentEvent.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 bg-[#3b5368] hover:bg-[#2c3e50] text-white font-roboto font-semibold text-xs rounded-xl tracking-wider shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                >
                  <span>📍</span>
                  <span>BUKA GOOGLE MAPS</span>
                </a>

                {/* Tombol Simpan ke Kalender (opsional, tergantung data) */}
                {currentEvent.calendarLink && (
                  <a
                    href={currentEvent.calendarLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-1.5 bg-white/75 hover:bg-white text-[#3b5368] border border-[#3b5368]/30 font-roboto font-medium text-[11px] rounded-xl tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                  >
                    <span>📅</span>
                    <span>SIMPAN KE KALENDER</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
