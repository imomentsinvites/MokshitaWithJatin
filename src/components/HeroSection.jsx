
import React, { useRef, useState, useEffect } from "react";
import { HeartIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

export function HeroSection({ isVideoPlaying, onStartPlayback, onOpeningEnded }) {
  const videoRef = useRef(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const assetBase = import.meta.env.BASE_URL;

  const handleHeroClick = () => {
    if (!isVideoPlaying && onStartPlayback) {
      onStartPlayback();
    }
  };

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

  // Clean, subtle shadow for premium text visibility
  const cleanTextShadow =
    "0 1px 3px rgba(0,0,0,.8), 0 0 2px rgba(255,255,255,.55)";

  return (
    <section
      className="hero-viewport"
      onClick={handleHeroClick}
    >
      {/* Opening Video */}
      <video
        ref={videoRef}
        src={`${assetBase}assets/opening.mp4`}
        poster={`${assetBase}assets/mo-ja-opening-design.png`}
        className="absolute inset-0 z-0 h-full w-full object-cover"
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

      {/* Exact opening artwork supplied by the couple. Keep it visible until guests tap to play. */}
      {!isVideoPlaying && (
        <img
          src={`${assetBase}assets/mo-ja-opening-design.png`}
          alt="Mokshita and Jatin wedding invitation artwork"
          className="hero-opening-art absolute inset-0 z-10 h-full w-full object-cover"
          draggable="false"
        />
      )}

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
        className={`hero-copy-group relative z-10 flex w-full flex-col items-center justify-center px-4 sm:px-6 text-center transition-all duration-1000 transform ${
          showOverlay
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-6 pointer-events-none"
        }`}
      >
        {/* Fine champagne-gold rule and heart */}
        <div className="hero-top-ornament mb-3 flex w-full max-w-[220px] items-center justify-center gap-3">
          <span className="hero-ornament-line" />
          <HeartIcon
            size={27}
            className="shrink-0"
            style={{
              color: "#861A3B",
              filter: "drop-shadow(0 2px 4px rgba(62,18,34,.24))",
            }}
          />
          <span className="hero-ornament-line" />
        </div>

        {/* Intro Message */}
        <p
          className="mb-1.5 whitespace-pre-line leading-tight"
          style={{
            fontFamily: "'Great Vibes', 'Dancing Script', cursive",
            color: "#B5122A",
            textShadow: cleanTextShadow,
            fontSize: "clamp(22px, 5.5vw, 26px)",
          }}
        >
          {WEDDING_DATA.introMessage}
        </p>

        {/* Divider with Heart */}
        <div className="mt-2 mb-3 sm:mb-4 flex w-full max-w-[250px] items-center justify-center gap-3">
          <div
            className="hero-ornament-line w-14"
            style={{
              background: "linear-gradient(90deg, transparent, #B58B52)",
            }}
          />

          <HeartIcon
            size={10}
            style={{
              color: "#861A3B",
              filter: "drop-shadow(0 1px 2px rgba(62,18,34,.2))",
            }}
          />

          <div
            className="hero-ornament-line w-14"
            style={{
              background: "linear-gradient(90deg, #B58B52, transparent)",
            }}
          />
        </div>

        {/* Names */}
        <h1
          className="font-normal flex flex-col items-center"
          style={{
            fontFamily: "'Great Vibes', 'Dancing Script', cursive",
            color: "#B5122A",
            textShadow:
              "0 2px 3px rgba(0,0,0,.75), 0 0 2px rgba(255,255,255,.65)",
            fontSize: "clamp(2.65rem, 10vw, 4.35rem)",
            lineHeight: 1.02,
          }}
        >
          <span>Mokshita</span>

          <span
            style={{
              fontSize: "0.62em",
              lineHeight: 1.2,
              margin: "0.06em 0",
            }}
          >
            &amp;
          </span>

          <span>Jatin</span>
        </h1>

        {/* Hashtag - Solid Deep Red and Crisp */}
        <p
          className="hero-hashtag"
          style={{
            fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
            color: "#B5122A",
            WebkitTextFillColor: "#B5122A",
            WebkitTextStroke: "0px transparent",
            fontSize: "clamp(1.05rem, 3.4vw, 1.22rem)",
            fontWeight: 600,
            fontStyle: "italic",
            letterSpacing: "0.035em",
          }}
        >
          #MoJaForever

          <span
            aria-label="red heart"
            style={{
              color: "#B5122A",
              WebkitTextFillColor: "#B5122A",
              fontStyle: "normal",
              marginLeft: "6px",
            }}
          >
            ♥
          </span>
        </p>
      </div>

      {/* Tap Anywhere to Open - Original Styling */}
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

      {/* Scroll Indicator - Clean Red, No Background */}
      {showOverlay && (
        <div className="absolute inset-x-0 bottom-12 z-10 flex flex-col items-center gap-1.5 pointer-events-none animate-bounce-slow">
          <span
            className="text-xs uppercase tracking-[0.25em] font-semibold"
            style={{
              color: "#B5122A",
              textShadow:
                "0 1px 3px rgba(0,0,0,.9), 0 0 3px rgba(255,255,255,.65)",
            }}
          >
            SCROLL
          </span>

          <svg
            className="w-5 h-5"
            style={{
              color: "#B5122A",
              filter: "drop-shadow(0 1px 2px rgba(0,0,0,.8))",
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
