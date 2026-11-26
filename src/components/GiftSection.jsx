import { useState } from "react";
import { weddingData } from "../data/weddingData";

export default function GiftSection() {
  const [copiedField, setCopiedField] = useState(null);
  // Tab switcher: "direct" (Transfer Bank / Rekening) | "shipping" (Kirim Kado Fisik)
  const [activeGiftTab, setActiveGiftTab] = useState("direct");

  // Salin teks ke clipboard
  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    // =========================================================================
    // SECTION GIFT / TANDA KASIH
    // Background: bg1.webp
    // =========================================================================
    <section
      id="hadiah"
      className="min-h-screen w-full py-16 px-6 text-center flex flex-col items-center justify-center relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/bg1.webp')" }}
    >
      <div className="max-w-md w-full flex flex-col items-center">
        {/* Header Section */}
        <div className="reveal-on-scroll">
          <span className="text-xs tracking-[0.3em] font-medium text-accent uppercase block mb-1">
            Wedding Gift
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-secondary font-medium tracking-wide">
            Tanda Kasih
          </h2>
          <div className="w-12 h-[1px] bg-accent/50 mx-auto mt-2 mb-3" />

          <p className="text-[11px] text-charcoal/75 max-w-xs mx-auto mb-5 leading-relaxed">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Dan jika
            memberi adalah ungkapan tanda kasih Anda, Anda dapat memberi kado secara
            cashless:
          </p>
        </div>

        {/* Tab Switcher: Rekening Bank vs Kirim Kado Fisik */}
        <div className="flex gap-1.5 p-1 rounded-2xl bg-secondary/10 backdrop-blur-md border border-secondary/15 mb-5 w-full max-w-xs shadow-xs reveal-on-scroll">
          <button
            type="button"
            onClick={() => setActiveGiftTab("direct")}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
              activeGiftTab === "direct"
                ? "bg-secondary text-primary shadow-sm"
                : "text-charcoal/65 hover:text-charcoal"
            }`}
          >
            💳 Transfer Bank
          </button>
          <button
            type="button"
            onClick={() => setActiveGiftTab("shipping")}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
              activeGiftTab === "shipping"
                ? "bg-secondary text-primary shadow-sm"
                : "text-charcoal/65 hover:text-charcoal"
            }`}
          >
            📦 Kirim Kado
          </button>
        </div>

        {/* Tab 1: Transfer Bank Langsung */}
        {activeGiftTab === "direct" && (
          <div className="w-full max-w-xs flex flex-col gap-3 animate-fade-in reveal-on-scroll">
            {weddingData.gift.directAccounts.map((acc, i) => (
              <div
                key={i}
                className="p-4 bg-white/85 backdrop-blur-sm rounded-2xl border border-secondary/20 shadow-sm flex items-center justify-between text-left"
              >
                <div>
                  <span className="text-[10px] font-bold text-accent uppercase block tracking-wider mb-0.5">
                    Bank {acc.bankName}
                  </span>
                  <span className="font-mono text-base font-bold text-secondary tracking-wider block">
                    {acc.accountNumber}
                  </span>
                  <span className="text-[11px] text-charcoal/70 block mt-0.5">
                    a.n. {acc.accountHolder}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(acc.accountNumber, `direct-${i}`)}
                  className="px-3.5 py-1.5 bg-secondary text-primary text-[11px] font-bold rounded-xl hover:bg-secondary/90 transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  {copiedField === `direct-${i}` ? "Tersalin! ✓" : "Salin No"}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Alamat Kirim Kado Fisik */}
        {activeGiftTab === "shipping" && (
          <div className="w-full max-w-xs p-5 bg-white/85 backdrop-blur-sm rounded-2xl border border-secondary/20 shadow-sm text-left animate-fade-in text-xs reveal-on-scroll">
            <span className="text-[10px] font-bold text-accent uppercase block mb-1 tracking-wider">
              Penerima Kado:
            </span>
            <p className="font-semibold text-secondary mb-1 text-xs">
              {weddingData.gift.shippingAddress.recipient} (
              {weddingData.gift.shippingAddress.phone})
            </p>
            <p className="text-[11px] text-charcoal/75 leading-relaxed mb-3.5">
              {weddingData.gift.shippingAddress.address}
            </p>
            <button
              type="button"
              onClick={() =>
                handleCopy(
                  weddingData.gift.shippingAddress.address,
                  "shipping"
                )
              }
              className="w-full py-2.5 bg-secondary text-primary text-xs font-bold rounded-xl transition-all cursor-pointer text-center block shadow-xs active:scale-98 hover:bg-secondary/90"
            >
              {copiedField === "shipping"
                ? "Alamat Tersalin! ✓"
                : "Salin Alamat Lengkap"}
            </button>
            {weddingData.gift.shippingAddress.notes && (
              <span className="text-[10px] text-charcoal/50 italic text-center block mt-2.5">
                {weddingData.gift.shippingAddress.notes}
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
