import React, { useRef, useState, useEffect } from "react";
import { HeartIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

export function HeroSection({ isVideoPlaying, onStartPlayback, onOpeningEnded }) {
  const videoRef = useRef(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [showGuruBlessing, setShowGuruBlessing] = useState(true);
  const [fadeGuruBlessing, setFadeGuruBlessing] = useState(false);
  const assetBase = import.meta.env.BASE_URL;

  // Handle click on the hero screen to start playback
  const handleHeroClick = () => {
    if (!isVideoPlaying && onStartPlayback) {
      onStartPlayback();

      // Keep the Guru Ji blessing visible briefly after the opening is tapped,
      // then fade it away gently while the entry video continues.
      setTimeout(() => setFadeGuruBlessing(true), 2000);
      setTimeout(() => setShowGuruBlessing(false), 3900);
    }
  };

  // Play/pause the video when isVideoPlaying state changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isVideoPlaying) {
      video.play().catch(() => { });
      // Fallback timer for 8 seconds (0:08)
      const timer = setTimeout(() => {
        setShowOverlay(true);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [isVideoPlaying]);

  // Trigger text overlay precisely at time 0.08 (8.0 seconds)
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.currentTime >= 8.0 && !showOverlay) {
      setShowOverlay(true);
    }
  };

  const handleOpeningEnded = () => {
    setShowOverlay(true);
    if (onOpeningEnded) onOpeningEnded();
    const video = videoRef.current;
    if (video) {
      video.src = `${assetBase}assets/background.mp4`;
      video.loop = true;
      video.play().catch(() => { });
    }
  };

  return (
    <section
      className="hero-viewport"
      onClick={handleHeroClick}
    >
      {/* Video Element with exact 0.08 timeupdate detection */}
      <video
        ref={videoRef}
        src={`${assetBase}assets/opening.mp4`}
        poster={`${assetBase}assets/opening-poster.jpg`}
        className="absolute inset-0 h-full w-full object-cover"
        playsInline
        muted
        preload="auto"
        controls={false}
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
        onContextMenu={(e) => e.preventDefault()}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleOpeningEnded}
      />

      {/* Compact Guru Ji blessing: visible on the opening poster and briefly
          after the guest taps to start the entry video. */}
      {showGuruBlessing && (
        <div
          className={`absolute inset-x-0 top-[5.5%] z-30 flex justify-center px-4 pointer-events-none transition-opacity duration-[1900ms] ease-in-out ${
            fadeGuruBlessing ? "opacity-0" : "opacity-100"
          }`}
          aria-label="Blessings always Guru Ji"
        >
          <p
            className="rounded-full px-5 py-2 text-center"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              fontSize: "clamp(1.2rem, 4.8vw, 1.65rem)",
              fontWeight: 600,
              letterSpacing: "0.045em",
              lineHeight: 1.15,
              color: "#ffe7a8",
              background: "linear-gradient(180deg, rgba(24,15,12,0.66), rgba(24,15,12,0.42))",
              border: "1px solid rgba(255,225,163,0.58)",
              boxShadow: "0 3px 18px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.12)",
              textShadow: "0 1px 5px rgba(0,0,0,0.9)",
              backdropFilter: "blur(5px)",
              WebkitBackdropFilter: "blur(5px)",
            }}
          >
            Blessings always Guru Ji
          </p>
        </div>
      )}

      {/* Cinematic Vignette Overlay matching reference */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${showOverlay ? "opacity-100" : "opacity-0"
          }`}
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* Opened Couple Names Overlay - Appears at time 0.08 */}
      <div
        className={`relative z-10 flex w-full flex-col items-center justify-center px-4 sm:px-6 text-center transition-all duration-1000 transform ${showOverlay
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-6 pointer-events-none"
          }`}
      >
        {/* 1. Top Heart Icon */}
        <div className="mb-2">
          <HeartIcon
            size={24}
            className="mx-auto"
            style={{ color: "#f5e6e0" }}
          />
        </div>

        {/* 2. Intro Message in 'Great Vibes' / Dancing Script */}
        <p
          className="mb-1.5 whitespace-pre-line leading-tight"
          style={{
            fontFamily: "'Great Vibes', 'Dancing Script', cursive",
            color: "#f5e6e0",
            fontSize: "clamp(22px, 5.5vw, 26px)",
            textShadow: "0 2px 12px rgba(0,0,0,0.75)",
          }}
        >
          {WEDDING_DATA.introMessage}
        </p>

        {/* 3. Divider with Center Heart */}
        <div className="mt-1.5 mb-3 sm:mb-4 flex items-center justify-center gap-2.5">
          <div
            className="h-px w-14"
            style={{ backgroundColor: "rgba(245,230,224,0.45)" }}
          />
          <HeartIcon
            size={10}
            style={{ color: "#f5e6e0" }}
          />
          <div
            className="h-px w-14"
            style={{ backgroundColor: "rgba(245,230,224,0.45)" }}
          />
        </div>

        {/* Names arranged as requested: bride, ampersand, groom */}
        <h1
          className="font-normal flex flex-col items-center"
          style={{
            fontFamily: "'Great Vibes', 'Dancing Script', cursive",
            color: "#f5e6e0",
            fontSize: "clamp(2.65rem, 10vw, 4.35rem)",
            lineHeight: 1.02,
            textShadow: "0 2px 14px rgba(0,0,0,0.75)",
          }}
        >
          <span>Mokshita</span>
          <span style={{ fontSize: "0.62em", lineHeight: 1.2, margin: "0.06em 0" }}>&amp;</span>
          <span>Jatin</span>
        </h1>
        <p
          className="mt-2 tracking-[0.22em] uppercase"
          style={{
            fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
            color: "#f1d2a9",
            fontSize: "clamp(0.78rem, 2.8vw, 0.98rem)",
            fontWeight: 600,
            textShadow: "0 2px 10px rgba(0,0,0,0.8)",
          }}
        >
          #MoJaForever
        </p>
      </div>

      {/* Unopened hint at bottom of envelope screen */}
      {!isVideoPlaying && (
        <div className="absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-2 pointer-events-none animate-pulse-slow">
          <div className="px-4 py-1.5 rounded-full bg-black/40 border border-white/20 backdrop-blur-md text-[#f5e6e0] text-xs font-display tracking-widest uppercase">
            Tap anywhere to open
          </div>
        </div>
      )}

      {/* 7. Bottom Bouncing Scroll Down indicator */}
      {showOverlay && (
        <div className="absolute inset-x-0 bottom-12 z-10 flex flex-col items-center gap-1.5 pointer-events-none animate-bounce-slow">
          <span
            className="text-xs uppercase tracking-[0.25em]"
            style={{
              color: "rgba(245,230,224,0.75)",
              textShadow: "0 1px 6px rgba(0,0,0,0.7)",
            }}
          >
            SCROLL
          </span>
          <svg
            className="w-5 h-5"
            style={{ color: "#f5e6e0" }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      )}
    </section>
  );
}
