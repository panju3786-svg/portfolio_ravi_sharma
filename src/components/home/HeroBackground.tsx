"use client";

import React, { useEffect, useRef, useState } from "react";
import { backgroundConfig, heroVideo } from "@/lib/images";

export const HeroBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [canPlayVideo, setCanPlayVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (backgroundConfig.mode !== "video") return;

    const isDesktopOrTablet = window.matchMedia("(min-width: 768px)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    const saveData = Boolean(nav.connection?.saveData);

    if (!isDesktopOrTablet || prefersReduced || saveData) return;

    const id = window.setTimeout(() => setCanPlayVideo(true), 50);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container || !canPlayVideo || videoFailed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [canPlayVideo, videoFailed]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Layer 1: Hero background video (desktop/tablet only, silent fallback if missing) */}
      {canPlayVideo && !videoFailed && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={heroVideo.poster}
          onError={() => setVideoFailed(true)}
          className="h-full w-full object-cover opacity-25"
        >
          <source src={heroVideo.webm} type="video/webm" />
          <source src={heroVideo.mp4} type="video/mp4" />
        </video>
      )}

      {/* Layer 3: Ornamental double gold frame inset 16px with 4-corner temple ornaments */}
      <div className="absolute inset-4 hidden rounded-[32px] border border-accent/25 md:block">
        <div className="absolute inset-1.5 rounded-[26px] border border-accent/15" />
      </div>
    </div>
  );
};
