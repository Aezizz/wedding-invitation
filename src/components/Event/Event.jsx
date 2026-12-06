import React, { useState } from "react";
import { weddingData } from "../../data/weddingData";
import Countdown from "./Countdown";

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
          <h2 className="font-serif text-3xl text-white font-normal tracking-wide drop-shadow-md mb-8 reveal-on-scroll">
            Save the Date
          </h2>

          {/* Countdown Timer — maxWidth mengontrol lebar kotak (ubah di sini) */}
          <Countdown maxWidth="max-w-[360px]" className="reveal-on-scroll" />
        </div>
      </div>

      {/* =========================================================================
          2. RANGKAIAN ACARA: Karangan Bunga Atas + Judul + Frame Card
      ========================================================================= */}
      <div className="relative w-full flex flex-col items-center pb-24">
        {/* KARANGAN BUNGA ATAS */}
        <div className="w-full max-w-[440px] relative z-20 pointer-events-none select-none top-0 reveal-on-scroll">
          <img
            src="/images/Karangan_Bunga_5_top.webp"
            alt="Karangan Bunga Atas"
            className="w-full h-auto block animate-sway-garland"
            draggable="false"
          />
        </div>

        {/* JUDUL SECTION: Akad & Resepsi */}
        <div className="relative z-20 text-center -top-10 pt-1 px-4 reveal-on-scroll">
          <h2 className="font-serif text-3xl text-secondary font-medium tracking-wide">
            Akad &amp; Resepsi
          </h2>
          <div className="w-12 h-[1px] bg-accent/50 mx-auto mt-2" />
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

              {/* DETAIL ACARA (Font serif sama dengan Kisah Cinta Kami) */}
              <div className="w-full flex flex-col items-center text-center my-auto font-serif">
                {/* 1. Judul Acara */}
                <h3 className="font-serif text-2xl font-medium text-[#1e293b] tracking-wide mb-2">
                  {currentEvent.title}
                </h3>

                {/* 2. Hierarki Tanggal: Hari -> Angka Tanggal Besar -> Bulan & Tahun */}
                <div className="flex flex-col items-center my-0.5">
                  <span className="font-serif text-base text-[#1e293b] font-normal leading-tight tracking-widest">
                    {currentEvent.dayName ? `${currentEvent.dayName},` : ""}
                  </span>
                  <span className="font-serif text-5xl text-[#1e293b] font-normal leading-none my-1 tracking-tight ">
                    {currentEvent.dateNumber ||
                      currentEvent.dateFormatted?.split(" ")[0]}
                  </span>
                  <span className="font-serif text-base text-[#1e293b] font-normal leading-tight tracking-widest">
                    {currentEvent.monthYear ||
                      currentEvent.dateFormatted?.split(" ").slice(1).join(" ")}
                  </span>
                </div>

                {/* 3. Waktu Acara */}
                <p className="font-serif text-sm text-[#1e293b] font-normal mt-2.5 mb-0.5 tracking-widest">
                  {currentEvent.time}
                </p>

                {/* 4. Nama Venue */}
                <p className="font-serif text-sm text-[#1e293b] font-normal leading-snug max-w-[280px] tracking-wide">
                  {currentEvent.venue}
                </p>
                <div className="w-16 h-[1px] bg-[#3b5368]/20 my-1" />
                {/* Alamat Tambahan (Hanya ditampilkan di Resepsi jika ada) */}
                {activeTab !== 0 && currentEvent.address && (
                  <p className="font-serif text-[11px] text-[#475569] mt-1 max-w-[280px] leading-relaxed line-clamp-2">
                    {currentEvent.address}
                  </p>
                )}

                {/* 5. Catatan Khusus (HANYA untuk Akad Nikah, TIDAK digabung dengan Resepsi) */}
                {activeTab === 0 && currentEvent.note && (
                  <p className="font-serif italic text-sm text-[#1e293b] mt-3">
                    {currentEvent.note}
                  </p>
                )}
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
