import React, { useRef, useState, useEffect } from "react";
import { HeartIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

export function HeroSection({ isVideoPlaying, onStartPlayback, onOpeningEnded }) {
  const videoRef = useRef(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [showGuruBlessing, setShowGuruBlessing] = useState(true);
  const [fadeGuruBlessing, setFadeGuruBlessing] = useState(false);
  const assetBase = import.meta.env.BASE_URL;

  const handleHeroClick = () => {
    if (!isVideoPlaying && onStartPlayback) {
      onStartPlayback();
      setTimeout(() => setFadeGuruBlessing(true), 2000);
      setTimeout(() => setShowGuruBlessing(false), 3900);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isVideoPlaying) return;

    video.play().catch(() => {});
    const timer = setTimeout(() => setShowOverlay(true), 8000);
    return () => clearTimeout(timer);
  }, [isVideoPlaying]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.currentTime >= 8 && !showOverlay) {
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

  const wine = "#7E1738";
  const gold = "#B58B52";
  const textShadow =
    "0 1px 1px rgba(255,248,239,.9), 0 3px 12px rgba(54,15,29,.34)";

  return (
    <section className="hero-viewport" onClick={handleHeroClick}>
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

      {/* Gentle edge shading; keeps the original video bright and visible. */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(54,20,32,.12), transparent 24%, transparent 76%, rgba(54,20,32,.12)), linear-gradient(180deg, rgba(48,18,30,.08), transparent 24%, transparent 72%, rgba(48,18,30,.24))",
        }}
      />

      {/* Names and invitation styling */}
      <div
        className={`absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center px-4 text-center transition-all duration-1000 ${
          showOverlay
            ? "opacity-100 translate-y-[-50%] pointer-events-auto"
            : "opacity-0 translate-y-[-44%] pointer-events-none"
        }`}
        style={{ paddingBottom: "clamp(34px, 7vh, 66px)" }}
      >
        {/* Top heart and fine gold rule */}
        <div className="mb-3 flex w-full max-w-[250px] items-center justify-center gap-3">
          <span
            className="h-px flex-1"
            style={{ background: `linear-gradient(90deg, transparent, ${gold})` }}
          />
          <HeartIcon
            size={29}
            className="shrink-0"
            style={{
              color: wine,
              filter: "drop-shadow(0 2px 4px rgba(68,20,35,.28))",
            }}
          />
          <span
            className="h-px flex-1"
            style={{ background: `linear-gradient(90deg, ${gold}, transparent)` }}
          />
        </div>

        <p
          className="mb-3 max-w-[92vw] whitespace-pre-line"
          style={{
            fontFamily: "'Great Vibes', 'Dancing Script', cursive",
            color: wine,
            fontSize: "clamp(27px, 7vw, 39px)",
            lineHeight: 1.12,
            textShadow,
          }}
        >
          {WEDDING_DATA.introMessage}
        </p>

        {/* Delicate divider */}
        <div className="mb-3 flex w-full max-w-[270px] items-center justify-center gap-3">
          <span
            className="h-px flex-1"
            style={{ background: `linear-gradient(90deg, transparent, ${gold})` }}
          />
          <HeartIcon
            size={13}
            style={{ color: wine, filter: "drop-shadow(0 1px 2px rgba(68,20,35,.2))" }}
          />
          <span
            className="h-px flex-1"
            style={{ background: `linear-gradient(90deg, ${gold}, transparent)` }}
          />
        </div>

        <h1
          className="flex flex-col items-center font-normal"
          style={{
            fontFamily: "'Great Vibes', 'Dancing Script', cursive",
            color: wine,
            fontSize: "clamp(3.45rem, 13vw, 5.4rem)",
            lineHeight: 0.98,
            textShadow,
            letterSpacing: "-0.015em",
          }}
        >
          <span>Mokshita</span>
          <span
            style={{
              color: gold,
              fontSize: "0.56em",
              lineHeight: 1.08,
              margin: "0.03em 0",
              textShadow: "0 1px 2px rgba(255,248,239,.9)",
            }}
          >
            &amp;
          </span>
          <span>Jatin</span>
        </h1>

        <p
          className="hero-hashtag mt-3"
          style={{
            fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
            color: wine,
            WebkitTextFillColor: wine,
            fontSize: "clamp(1.18rem, 4.2vw, 1.48rem)",
            fontWeight: 700,
            fontStyle: "italic",
            letterSpacing: "0.055em",
            textShadow,
          }}
        >
          #MoJaForever
          <span
            aria-label="red heart"
            style={{ color: wine, WebkitTextFillColor: wine, marginLeft: 6 }}
          >
            ♥
          </span>
        </p>
      </div>

      {/* Guru Ji blessing retains its original wording and fade timing. */}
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
              background:
                "linear-gradient(180deg, rgba(24,15,12,.66), rgba(24,15,12,.42))",
              border: "1px solid rgba(255,225,163,.58)",
              boxShadow: "0 3px 18px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.12)",
              textShadow: "0 1px 5px rgba(0,0,0,.9)",
              backdropFilter: "blur(5px)",
              WebkitBackdropFilter: "blur(5px)",
            }}
          >
            Blessings always Guru Ji
          </p>
        </div>
      )}

      {!isVideoPlaying && (
        <div className="absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-2 pointer-events-none animate-pulse-slow">
          <div
            className="rounded-full border px-4 py-1.5 text-xs font-display uppercase tracking-widest backdrop-blur-md"
            style={{
              color: "#f2d39a",
              background: "rgba(83,30,49,.78)",
              borderColor: "rgba(230,194,135,.55)",
            }}
          >
            Tap anywhere to open
          </div>
        </div>
      )}

      {/* Scroll wording and behaviour are unchanged. */}
      {showOverlay && (
        <div className="absolute inset-x-0 bottom-12 z-10 flex flex-col items-center gap-1.5 pointer-events-none animate-bounce-slow">
          <span
            className="text-xs font-semibold uppercase tracking-[0.25em]"
            style={{
              color: wine,
              textShadow: "0 1px 2px rgba(255,248,239,.9), 0 2px 5px rgba(54,15,29,.35)",
            }}
          >
            SCROLL
          </span>
          <svg
            className="h-5 w-5"
            style={{
              color: wine,
              filter: "drop-shadow(0 1px 2px rgba(255,248,239,.75))",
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
