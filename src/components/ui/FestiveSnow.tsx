"use client";

import { useEffect, useState } from "react";

const FLAKES = [
  { left: "5%",  size: 5, dur: 10, delay: 0,    opacity: 0.7 },
  { left: "12%", size: 3, dur: 13, delay: 1.5,  opacity: 0.5 },
  { left: "20%", size: 6, dur: 9,  delay: 0.5,  opacity: 0.8 },
  { left: "28%", size: 2, dur: 14, delay: 3,    opacity: 0.4 },
  { left: "35%", size: 4, dur: 11, delay: 2,    opacity: 0.65 },
  { left: "42%", size: 5, dur: 8,  delay: 4,    opacity: 0.7 },
  { left: "50%", size: 3, dur: 12, delay: 1,    opacity: 0.55 },
  { left: "58%", size: 6, dur: 10, delay: 5,    opacity: 0.6 },
  { left: "65%", size: 2, dur: 15, delay: 2.5,  opacity: 0.45 },
  { left: "72%", size: 4, dur: 9,  delay: 0.8,  opacity: 0.75 },
  { left: "80%", size: 5, dur: 13, delay: 3.5,  opacity: 0.65 },
  { left: "88%", size: 3, dur: 11, delay: 1.2,  opacity: 0.5 },
  { left: "95%", size: 4, dur: 10, delay: 4.5,  opacity: 0.7 },
  { left: "8%",  size: 2, dur: 16, delay: 6,    opacity: 0.4 },
  { left: "55%", size: 5, dur: 7,  delay: 7,    opacity: 0.6 },
  { left: "75%", size: 3, dur: 12, delay: 8,    opacity: 0.5 },
  { left: "32%", size: 4, dur: 9,  delay: 9,    opacity: 0.65 },
  { left: "90%", size: 2, dur: 14, delay: 2.8,  opacity: 0.4 },
];

export function FestiveSnow() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes snowfall {
          0%   { transform: translateY(-24px) translateX(0) rotate(0deg);   opacity: 0; }
          5%   { opacity: 1; }
          95%  { opacity: 0.8; }
          100% { transform: translateY(100vh) translateX(30px) rotate(360deg); opacity: 0; }
        }
        @keyframes sway {
          0%, 100% { margin-left: 0; }
          50% { margin-left: 18px; }
        }
        .snow-flake {
          position: fixed;
          top: -10px;
          border-radius: 50%;
          background: #fff;
          pointer-events: none;
          z-index: 9998;
          animation: snowfall linear infinite, sway ease-in-out infinite;
        }
        @keyframes banner-shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes star-spin {
          from { transform: rotate(0deg) scale(1); }
          50%  { transform: rotate(180deg) scale(1.3); }
          to   { transform: rotate(360deg) scale(1); }
        }
        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .festive-ticker-track {
          display: flex;
          width: max-content;
          animation: ticker 22s linear infinite;
          white-space: nowrap;
        }
        .festive-ticker-track:hover {
          animation-play-state: paused;
        }
      `}} />

      {/* Snowflakes */}
      {FLAKES.map((f, i) => (
        <div
          key={i}
          className="snow-flake"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.dur}s, ${f.dur * 1.4}s`,
            animationDelay: `${f.delay}s, ${f.delay * 0.5}s`,
            boxShadow: f.size >= 5 ? "0 0 4px rgba(255,255,255,0.8)" : "none",
          }}
        />
      ))}

      {/* Festive ticker banner */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 9997,
          background: "linear-gradient(90deg, #1a1008, #7c2d12, #d97706, #7c2d12, #1a1008)",
          backgroundSize: "300% 100%",
          animation: "banner-shimmer 6s ease infinite",
          overflow: "hidden",
          height: 32,
          display: "flex",
          alignItems: "center",
          boxShadow: "0 -2px 16px rgba(217,119,6,0.30)",
        }}
      >
        {/* Track duplicated for seamless loop */}
        <div className="festive-ticker-track" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#fde68a", alignItems: "center", gap: 20 }}>
          {[0, 1].map(copy => (
            <span key={copy} style={{ display: "inline-flex", alignItems: "center", gap: 20, paddingRight: 60 }}>
              <span style={{ animation: "star-spin 4s ease-in-out infinite", display: "inline-block" }}>✦</span>
              <span style={{ fontSize: 12, fontWeight: 900, letterSpacing: "0.2em" }}>Joyeuses Fêtes</span>
              <span style={{ animation: "star-spin 4s ease-in-out infinite 1s", display: "inline-block" }}>❄</span>
              <span style={{ opacity: 0.85 }}>SILVIO STORE vous souhaite de belles fêtes de fin d&apos;année</span>
              <span style={{ animation: "star-spin 4s ease-in-out infinite 2s", display: "inline-block" }}>❄</span>
              <span style={{ fontSize: 12, fontWeight: 900, letterSpacing: "0.2em" }}>Meilleurs Vœux</span>
              <span style={{ animation: "star-spin 4s ease-in-out infinite 3s", display: "inline-block" }}>✦</span>
              <span style={{ opacity: 0.5 }}>·</span>
              <span>Livraison dans toute la sous région</span>
              <span style={{ animation: "star-spin 4s ease-in-out infinite 0.5s", display: "inline-block" }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
