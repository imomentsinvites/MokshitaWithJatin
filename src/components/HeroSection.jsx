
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
      setTimeout(() => setFadeGuruBlessing(true), 2000);
      setTimeout(() => setShowGuruBlessing(false), 3900);
    }
  };

  // Play/pause the video when isVideoPlaying state changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isVideoPlaying) {
      video.play().catch(() => {});
      const timer = setTimeout(() => {
        setShowOverlay(true);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [isVideoPlaying]);

  // Trigger text overlay at 8 seconds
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
      video.play().catch(() => {});
    }
  };

  const redGlow = "0 0 2px rgba(255,255,255,1), 0 0 7px rgba(255,225,230,.95), 0 0 15px rgba(181,18,42,.85), 0 3px 12px rgba(0,0,0,.85)";

  return (
    <section
      className="hero-viewport"
      onClick={handleHeroClick}
    >
      {/* Opening Video */}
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

      {/* Cinematic Vignette */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
          showOverlay ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* Couple Names Overlay */}
      <div
        className={`relative z-10 flex w-full flex-col items-center justify-center px-4 sm:px-6 text-center transition-all duration-1000 transform ${
          showOverlay
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-6 pointer-events-none"
        }`}
      >
        {/* Top Heart */}
        <div className="mb-2">
          <HeartIcon
            size={24}
            className="mx-auto"
            style={{
              color: "#B5122A",
              filter: "drop-shadow(0 0 5px rgba(255,225,230,.95)) drop-shadow(0 0 9px rgba(181,18,42,.8))",
            }}
          />
        </div>

        {/* Intro Message */}
        <p
          className="mb-1.5 whitespace-pre-line leading-tight"
          style={{
            fontFamily: "'Great Vibes', 'Dancing Script', cursive",
            color: "#B5122A",
            textShadow: redGlow,
            fontSize: "clamp(22px, 5.5vw, 26px)",
          }}
        >
          {WEDDING_DATA.introMessage}
        </p>

        {/* Divider with Heart */}
        <div className="mt-1.5 mb-3 sm:mb-4 flex items-center justify-center gap-2.5">
          <div
            className="h-px w-14"
            style={{
              backgroundColor: "rgba(181,18,42,0.85)",
              boxShadow: "0 0 6px rgba(255,220,225,.9)",
            }}
          />
          <HeartIcon
            size={10}
            style={{
              color: "#B5122A",
              filter: "drop-shadow(0 0 5px rgba(255,225,230,.95))",
            }}
          />
          <div
            className="h-px w-14"
            style={{
              backgroundColor: "rgba(181,18,42,0.85)",
              boxShadow: "0 0 6px rgba(255,220,225,.9)",
            }}
          />
        </div>

        {/* Names */}
        <h1
          className="font-normal flex flex-col items-center"
          style={{
            fontFamily: "'Great Vibes', 'Dancing Script', cursive",
            color: "#B5122A",
            textShadow: "0 0 3px rgba(255,255,255,1), 0 0 9px rgba(255,225,230,.95), 0 0 18px rgba(181,18,42,.9), 0 3px 15px rgba(0,0,0,.9)",
            fontSize: "clamp(2.65rem, 10vw, 4.35rem)",
            lineHeight: 1.02,
          }}
        >
          <span>Mokshita</span>
          <span style={{ fontSize: "0.62em", lineHeight: 1.2, margin: "0.06em 0" }}>
            &amp;
          </span>
          <span>Jatin</span>
        </h1>

        {/* Hashtag - Entirely Red */}
        <p
          className="hero-hashtag"
          style={{
            fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
            color: "#B5122A",
            fontSize: "clamp(1.05rem, 3.4vw, 1.25rem)",
            fontWeight: 700,
            fontStyle: "italic",
            letterSpacing: "0.08em",
            textShadow: "0 0 2px rgba(255,255,255,1), 0 0 7px rgba(255,225,230,1), 0 0 14px rgba(181,18,42,.95), 0 2px 10px rgba(0,0,0,.95)",
          }}
        >
          #MoJaForever
          <span
            aria-label="red heart"
            style={{
              color: "#B5122A",
              fontStyle: "normal",
              marginLeft: "5px",
              textShadow: "0 0 5px rgba(255,255,255,1), 0 0 12px rgba(181,18,42,.95)",
            }}
          >
            ♥
          </span>
        </p>
      </div>

      {/* Original Guru Ji Blessing - Unchanged */}
      {showGuruBlessing && (
        <div
          className={`absolute inset-x-0 z-30 flex justify-center px-4 pointer-events-none transition-opacity duration-[1900ms] ease-in-out ${
            fadeGuruBlessing ? "opacity-0" : "opacity-100"
          }`}
          aria-label="Blessings always Guru Ji"
          style={{ top: "20%" }}
        >
          <p
            className="rounded-full px-4 py-1.5 text-center"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              fontSize: "clamp(1rem, 3.8vw, 1.25rem)",
              fontWeight: 600,
              letterSpacing: "0.035em",
              lineHeight: 1.15,
              color: "#f0c879",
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

      {/* Original Tap Anywhere Hint - Unchanged */}
      {!isVideoPlaying && (
        <div className="absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-2 pointer-events-none animate-pulse-slow">
          <div
            className="px-4 py-1.5 rounded-full border backdrop-blur-md text-xs font-display tracking-widest uppercase"
            style={{
              color: "#f2d39a",
              background: "rgba(83, 30, 49, .78)",
              borderColor: "rgba(230, 194, 135, .55)",
            }}
          >
            Tap anywhere to open
          </div>
        </div>
      )}

      {/* Scroll Indicator - Red Glow, No Background or Oval */}
      {showOverlay && (
        <div className="absolute inset-x-0 bottom-12 z-10 flex flex-col items-center gap-1.5 pointer-events-none animate-bounce-slow">
          <span
            className="text-xs uppercase tracking-[0.25em] font-semibold"
            style={{
              color: "#B5122A",
              textShadow: "0 0 3px rgba(255,255,255,1), 0 0 8px rgba(255,225,230,1), 0 0 15px rgba(181,18,42,.95), 0 2px 7px rgba(0,0,0,.95)",
            }}
          >
            SCROLL
          </span>
          <svg
            className="w-5 h-5"
            style={{
              color: "#B5122A",
              filter: "drop-shadow(0 0 3px rgba(255,255,255,1)) drop-shadow(0 0 8px rgba(181,18,42,.95))",
            }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      )}
    </section>
  );
}
