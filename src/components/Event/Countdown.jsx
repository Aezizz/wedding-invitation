import React from "react";
import useCountdown from "../../hooks/useCountdown";
import { weddingData } from "../../data/weddingData";

export default function Countdown({
  maxWidth = "max-w-[360px]",
  className = "",
}) {
  const { days, hours, minutes, seconds, isTimeUp } = useCountdown(
    weddingData.events.targetCountdown,
  );

  if (isTimeUp) {
    return (
      <div className="text-center font-serif text-lg text-white font-semibold my-4 py-3 px-6 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30">
        🎉 Momen Bahagia Sedang Berlangsung!
      </div>
    );
  }

  const timeBlocks = [
    { label: "Hari", value: days },
    { label: "Jam", value: hours },
    { label: "Menit", value: minutes },
    { label: "Detik", value: seconds },
  ];

  return (
    <div
      className={`grid grid-cols-4 gap-2.5 sm:gap-3 mx-auto w-full ${maxWidth} ${className}`}
    >
      {timeBlocks.map((block, idx) => (
        <div
          key={idx}
          className="flex flex-col items-center justify-center aspect-square bg-white/20 backdrop-blur-md rounded-xl border border-white/30 shadow-lg p-2 transition-transform hover:scale-105"
        >
          <span className="font-serif text-2xl sm:text-3xl font-bold text-white drop-shadow-md">
            {String(block.value).padStart(2, "0")}
          </span>
          <span className="font-sans text-xs text-white/95 mt-1 drop-shadow-xs font-normal">
            {block.label}
          </span>
        </div>
      ))}
    </div>
  );
}
