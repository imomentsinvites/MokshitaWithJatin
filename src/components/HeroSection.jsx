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
