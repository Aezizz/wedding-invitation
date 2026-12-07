import { useState } from "react";
import { weddingData } from "../../data/weddingData";

function resolveMaxPax(guestData, fallbackName = "") {
  if (typeof guestData?.maxPax === "number" && guestData.maxPax > 0) {
    return guestData.maxPax;
  }
  const rawName = guestData?.name || fallbackName || "";
  if (/(&|partner|keluarga)/i.test(rawName)) {
    return 2;
  }
  return 1;
}

export default function GiftRSVP({
  guestData,
  form,
  setForm,
  rsvpTab,
  setRsvpTab,
  comments,
  submittingRSVP,
  handleRSVPSubmit,
}) {
  const maxPax = resolveMaxPax(guestData, form?.name);
  const guestDisplayName = guestData?.name || form?.name || "";
  const isFamilyGuest = /keluarga/i.test(guestDisplayName);
  const isTeamGuest = /\bteam\b/i.test(guestDisplayName);
  const isLargeGroup = !isFamilyGuest && !isTeamGuest && maxPax > 10;

  // Filter duplikat ucapan (nama + isi pesan sama persis) agar tidak tampil ganda di frontend
  const uniqueComments = [];
  const seenComments = new Set();
  for (const c of comments) {
    const key = `${(c.name || "").trim().toLowerCase()}|${(c.message || "").trim().toLowerCase()}`;
    if (!seenComments.has(key)) {
      seenComments.add(key);
      uniqueComments.push(c);
    }
  }
  const [copiedField, setCopiedField] = useState(null);
  const [activeGiftTab, setActiveGiftTab] = useState("direct");

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    // =========================================================================
    // SECTION GIFT + RSVP (GABUNGAN)
    // Background: Background_1.webp (krem — sama dengan Event)
    // Layout: Dua frame Frame_2-1.webp (Kado & RSVP) seperti Rangkaian Acara
    // =========================================================================
    <section
      id="hadiah"
      className="w-full relative overflow-hidden flex flex-col items-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/Background_1.webp')" }}
    >
      {/* =========================================================================
          KARANGAN BUNGA PALING ATAS (Tepat setelah batas atas / sebelum teks Gift & Wishes)
      ========================================================================= */}
      <div className="w-full max-w-[440px] relative z-20 pointer-events-none select-none top-0 reveal-on-scroll">
        <img
          src="/images/Karangan_Bunga_5_top.webp"
          alt="Karangan Bunga Paling Atas"
          className="w-full h-auto block animate-sway-garland"
          draggable="false"
        />
      </div>

      {/* =========================================================================
          HEADER SECTION — Judul & Dekorasi Atas
      ========================================================================= */}
      <div className="w-full flex flex-col items-center pt-2 pb-6 px-4">
        <div className="reveal-on-scroll text-center">
          <h2 className="font-serif text-3xl text-[#1e293b] font-normal tracking-wide">
            Kasih &amp; Doa
          </h2>
          <div className="w-12 h-[1px] bg-[#c49d48]/50 mx-auto mt-2 mb-1" />
        </div>
      </div>

      {/* =========================================================================
          WRAPPER DUA FRAME (Kado & RSVP) — seperti susunan Rangkaian Acara
      ========================================================================= */}
      <div className="relative w-full flex flex-col items-center gap-0 pb-20">
        {/* ===================================================================
            FRAME 1: WEDDING GIFT / TANDA KASIH
            Frame_2-1.webp
        =================================================================== */}
        <div className="relative w-full flex flex-col items-center">
          {/* Frame Card Kado */}
          <div className="relative z-10 w-full max-w-[400px] px-3 reveal-on-scroll-zoom">
            <div className="relative w-full">
              {/* Frame dekoratif Frame_2-1.webp */}
              <img
                src="/images/Frame_2-1.webp"
                alt="Bingkai Wedding Gift"
                className="w-full h-auto block select-none"
                draggable="false"
              />

              {/* CONTENT OVERLAY di atas frame */}
              <div
                className="absolute inset-0 z-20 flex flex-col items-center justify-between text-center"
                style={{
                  paddingTop: "14%",
                  paddingBottom: "10%",
                  paddingLeft: "8%",
                  paddingRight: "8%",
                }}
              >
                {/* Judul Kado */}
                <div className="flex flex-col items-center mb-1">
                  <span className="text-lg">🎁</span>
                  <h3 className="font-serif text-xl font-medium text-[#1e293b] tracking-wide">
                    Tanda Kasih
                  </h3>
                  <p className="font-roboto text-[10px] text-[#475569] max-w-[220px] mt-1 leading-relaxed">
                    Doa restu Anda merupakan karunia yang sangat berarti. Jika
                    berkenan memberi tanda kasih:
                  </p>
                </div>

                {/* TAB PILLS: Transfer Bank | Kirim Kado */}
                <div className="flex gap-2 w-full max-w-[260px] justify-center mb-0">
                  {[
                    { key: "direct", label: "💳 Transfer", emoji: "" },
                    { key: "shipping", label: "📦 Kirim Kado", emoji: "" },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveGiftTab(tab.key)}
                      className={`flex-1 py-1.5 px-2 rounded-full text-[10px] font-semibold tracking-wider transition-all duration-300 cursor-pointer shadow-xs ${
                        activeGiftTab === tab.key
                          ? "bg-[#3b5368] text-white shadow-md scale-102"
                          : "bg-white/60 hover:bg-white/80 text-[#475569] border border-[#3b5368]/20"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* TAB CONTENT: Transfer Bank */}
                {activeGiftTab === "direct" && (
                  <div className="w-full flex flex-col gap-1 my-auto">
                    {weddingData.gift.directAccounts.map((acc, i) => (
                      <div
                        key={i}
                        className="w-[88%] max-w-[270px] mx-auto px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-xl border border-[#3b5368]/15 shadow-xs flex items-center justify-between text-left"
                      >
                        <div>
                          <span className="text-[9px] font-bold text-[#c49d48] uppercase block tracking-wider mb-0.5">
                            Bank {acc.bankName}
                          </span>
                          <span className="font-mono text-sm font-bold text-[#1e293b] tracking-wider block">
                            {acc.accountNumber}
                          </span>
                          <span className="text-[10px] text-[#475569] block mt-0.5">
                            a.n. {acc.accountHolder}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(acc.accountNumber, `direct-${i}`)
                          }
                          className="px-3 py-1.5 bg-[#3b5368] text-white text-[10px] font-bold rounded-lg hover:bg-[#2c3e50] transition-all cursor-pointer shadow-xs active:scale-95 whitespace-nowrap"
                        >
                          {copiedField === `direct-${i}`
                            ? "✓ Disalin"
                            : "Salin"}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* TAB CONTENT: Kirim Kado Fisik */}
                {activeGiftTab === "shipping" && (
                  <div className="w-[88%] max-w-[270px] mx-auto px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-xl border border-[#3b5368]/15 shadow-xs text-left my-auto">
                    <span className="text-[9px] font-bold text-[#c49d48] uppercase block mb-2 tracking-wider">
                      Penerima Kado:
                    </span>
                    <p className="font-semibold text-[#1e293b] mb-1 text-xs">
                      {weddingData.gift.shippingAddress.recipient}{" "}
                      <span className="font-normal text-[#475569]">
                        ({weddingData.gift.shippingAddress.phone})
                      </span>
                    </p>
                    <p className="text-[10px] text-[#475569] leading-relaxed mb-3">
                      {weddingData.gift.shippingAddress.address}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          weddingData.gift.shippingAddress.address,
                          "shipping",
                        )
                      }
                      className="w-full py-2 bg-[#3b5368] text-white text-[10px] font-bold rounded-lg transition-all cursor-pointer text-center block shadow-xs active:scale-98 hover:bg-[#2c3e50]"
                    >
                      {copiedField === "shipping"
                        ? "✓ Alamat Tersalin!"
                        : "Salin Alamat Lengkap"}
                    </button>
                    {weddingData.gift.shippingAddress.notes && (
                      <span className="text-[9px] text-[#475569]/60 italic text-center block mt-2">
                        {weddingData.gift.shippingAddress.notes}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================================
            FRAME 2: RSVP & UCAPAN DOA
            Frame_2-1.webp
        =================================================================== */}
        <div
          id="rsvp"
          className="relative w-full flex flex-col items-center mt-10"
        >
          {/* Frame Card RSVP */}
          <div className="relative z-10 w-full max-w-[400px] px-3 reveal-on-scroll-zoom">
            <div className="relative w-full">
              {/* Aksesoris Bunga Sudut Kanan Bawah RSVP */}
              <div className="absolute -bottom-45 -right-23 w-60 z-30 pointer-events-none select-none reveal-on-scroll-right reveal-delay-4">
                <img
                  src="/images/Karangan Bunga_3.webp"
                  alt="Bunga Sudut Bawah RSVP"
                  className="w-full h-auto block animate-sway-flower-br"
                />
              </div>

              {/* Frame dekoratif Frame_2-1.webp */}
              <img
                src="/images/Frame_2-1.webp"
                alt="Bingkai RSVP"
                className="w-full h-auto block select-none"
                draggable="false"
              />

              {/* CONTENT OVERLAY di atas frame */}
              <div
                className="absolute inset-0 z-20 flex flex-col items-center justify-between text-center"
                style={{
                  paddingTop: "14%",
                  paddingBottom: "10%",
                  paddingLeft: "8%",
                  paddingRight: "8%",
                }}
              >
                {/* Judul RSVP */}
                <div className="flex flex-col items-center mb-1">
                  <span className="text-lg">💌</span>
                  <h3 className="font-serif text-xl font-medium text-[#1e293b] tracking-wide">
                    RSVP &amp; Doa Restu
                  </h3>
                </div>

                {/* TAB PILLS: Kirim Ucapan | Doa Tamu */}
                <div className="flex gap-2 w-full max-w-[260px] justify-center mb-2">
                  {[
                    { key: "form", label: "✍️ Kirim Ucapan" },
                    { key: "comments", label: `💌 Doa (${uniqueComments.length})` },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setRsvpTab(tab.key)}
                      className={`flex-1 py-1.5 px-2 rounded-full text-[10px] font-semibold tracking-wider transition-all duration-300 cursor-pointer shadow-xs ${
                        rsvpTab === tab.key
                          ? "bg-[#3b5368] text-white shadow-md scale-102"
                          : "bg-white/60 hover:bg-white/80 text-[#475569] border border-[#3b5368]/20"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* TAB 1: Form RSVP */}
                {rsvpTab === "form" && (
                  <form
                    onSubmit={handleRSVPSubmit}
                    className="w-[88%] max-w-[265px] mx-auto flex flex-col gap-2 my-auto text-left"
                  >
                    {/* Nama (Terkunci sesuai nama tamu undangan) */}
                    <div>
                      <label className="text-[9px] font-semibold uppercase text-[#475569] tracking-wider block mb-0.5">
                        Nama Anda
                      </label>
                      <input
                        type="text"
                        required
                        readOnly
                        placeholder="Nama lengkap Anda"
                        className="w-full px-3 py-2 bg-[#3b5368]/10 border border-[#3b5368]/20 rounded-lg focus:outline-none text-[11px] text-[#1e293b]/85 font-medium cursor-not-allowed select-none"
                        value={form.name}
                      />
                    </div>

                    {/* Kehadiran & Jumlah Tamu (2 Dropdown Berdampingan) */}
                    <div>
                      <label className="text-[9px] font-semibold uppercase text-[#475569] tracking-wider block mb-0.5">
                        Konfirmasi Kehadiran
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {/* Dropdown Kiri: Status Kehadiran */}
                        <select
                          className="text-[12px] font-serif w-full px-2.5 py-1.5 bg-white/80 border border-[#3b5368]/20 rounded-lg focus:outline-none focus:border-[#3b5368] text-base text-[#1e293b]"
                          value={form.attendance}
                          onChange={(e) => {
                            const nextStatus = e.target.value;
                            setForm({
                              ...form,
                              attendance: nextStatus,
                              pax: nextStatus === "hadir" ? maxPax : 0,
                            });
                          }}
                        >
                          <option value="hadir">Hadir</option>
                          <option value="tidak_hadir">Tidak Hadir</option>
                        </select>

                        {/* Dropdown Kanan: Jumlah Person sesuai kuota maxPax */}
                        <select
                          disabled={form.attendance === "tidak_hadir"}
                          className={`text-[12px] font-serif w-full px-2.5 py-1.5 bg-white/80 border border-[#3b5368]/20 rounded-lg focus:outline-none focus:border-[#3b5368] text-base text-[#1e293b] transition-opacity ${
                            form.attendance === "tidak_hadir"
                              ? "opacity-50 cursor-not-allowed"
                              : ""
                          }`}
                          value={
                            form.attendance === "tidak_hadir"
                              ? 0
                              : form.pax || maxPax
                          }
                          onChange={(e) =>
                            setForm({
                              ...form,
                              pax: Number(e.target.value),
                            })
                          }
                        >
                          {form.attendance === "tidak_hadir" ? (
                            <option value={0}>0 Person</option>
                          ) : isFamilyGuest || isLargeGroup ? (
                            <option value={1}>Keluarga</option>
                          ) : isTeamGuest ? (
                            <option value={1}>Team</option>
                          ) : (
                            Array.from({ length: maxPax }, (_, i) => i + 1).map(
                              (num) => (
                                <option key={num} value={num}>
                                  {num} Person
                                </option>
                              ),
                            )
                          )}
                        </select>
                      </div>
                    </div>

                    {/* Ucapan */}
                    <div>
                      <label className="text-[9px] font-semibold uppercase text-[#475569] tracking-wider block mb-0.5">
                        Ucapan &amp; Doa Restu
                      </label>
                      <textarea
                        rows="3"
                        required
                        placeholder="Tuliskan ucapan dan doa terbaik..."
                        className="w-full px-3 py-2 bg-white/80 border border-[#3b5368]/20 rounded-lg focus:outline-none focus:border-[#3b5368] text-[11px] text-[#1e293b] resize-none leading-relaxed"
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submittingRSVP}
                      className="w-full py-2.5 bg-[#3b5368] hover:bg-[#2c3e50] text-white font-semibold rounded-lg text-[10px] tracking-wider uppercase shadow-sm cursor-pointer active:scale-98 transition-all disabled:opacity-50 flex items-center justify-center gap-1.5"
                    >
                      {submittingRSVP
                        ? "MENGIRIMKAN..."
                        : "KIRIM UCAPAN DOA 💌"}
                    </button>
                  </form>
                )}

                {/* TAB 2: Doa Tamu */}
                {rsvpTab === "comments" && (
                  <div className="w-full max-h-[200px] overflow-y-auto text-left flex flex-col gap-2 pr-0.5 my-auto">
                    {uniqueComments.length === 0 ? (
                      <div className="p-4 bg-white/75 backdrop-blur-sm border border-[#3b5368]/15 rounded-xl text-center shadow-xs">
                        <p className="text-[#475569] text-[11px] leading-relaxed">
                          Belum ada ucapan doa. Jadilah yang pertama mengirimkan
                          doa restu untuk Rama &amp; Apsari.
                        </p>
                      </div>
                    ) : (
                      uniqueComments.map((c, i) => (
                        <div
                          key={i}
                          className="p-3 bg-white/80 backdrop-blur-sm border border-[#3b5368]/15 rounded-xl text-xs shadow-xs"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-[#1e293b] text-[11px]">
                              {c.name}
                            </span>
                            <span
                              className={`text-[8px] font-bold px-2 py-0.5 rounded-full ${
                                c.attendance === "Hadir"
                                  ? "bg-[#3b5368]/10 text-[#3b5368] border border-[#3b5368]/20"
                                  : "bg-[#c49d48]/15 text-[#8b6a2e] border border-[#c49d48]/25"
                              }`}
                            >
                              {c.attendance}
                            </span>
                          </div>
                          <p className="text-[#475569] leading-relaxed text-[10px]">
                            "{c.message}"
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* End RSVP Frame */}
      </div>
      {/* End Wrapper */}
    </section>
  );
}
