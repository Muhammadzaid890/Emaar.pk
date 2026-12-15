'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import './EmaarIntro.css';

const STORAGE_KEY = 'emaar_karachi_intro_seen_v1';

export default function EmaarIntro({
  enabled = true,
  duration = 4600,
  videoSrc = '/videos/karachi-sea-view.mp4',
}) {
  const [shouldRender, setShouldRender] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const videoRef = useRef(null);
  const exitTimerRef = useRef(null);
  const removeTimerRef = useRef(null);

  const finishIntro = useCallback(() => {
    setIsExiting((prev) => {
      if (prev) return prev;
      try {
        sessionStorage.setItem(STORAGE_KEY, 'true');
      } catch (_) {}

      document.body.style.overflow = '';

      removeTimerRef.current = setTimeout(() => {
        setShouldRender(false);
      }, 850);

      return true;
    });
  }, []);

  useEffect(() => {
    if (!enabled) return;

    try {
      if (sessionStorage.getItem(STORAGE_KEY) === 'true') {
        return;
      }
    } catch (_) {}

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reduced = mediaQuery.matches;
    setPrefersReducedMotion(reduced);

    setShouldRender(true);
    document.body.style.overflow = 'hidden';

    const activeDuration = reduced ? 2200 : duration;

    exitTimerRef.current = setTimeout(() => {
      finishIntro();
    }, activeDuration);

    return () => {
      clearTimeout(exitTimerRef.current);
      clearTimeout(removeTimerRef.current);
      document.body.style.overflow = '';
    };
  }, [enabled, duration, finishIntro]);

  useEffect(() => {
    if (shouldRender && videoRef.current && !prefersReducedMotion) {
      videoRef.current.play().catch(() => {
        setVideoFailed(true);
      });
    }
  }, [shouldRender, prefersReducedMotion]);

  if (!enabled || !shouldRender) return null;

  return (
    <div
      className={`emaar-intro-overlay ${isExiting ? 'is-exiting' : ''}`}
      role="dialog"
      aria-label="Welcome to Emaar Karachi"
    >
      <div className="emaar-intro-content">
        {/* Large Bold Masked Video Text: EmaarKarachi.Pk */}
        <div className="emaar-video-text-wrapper">
          <svg
            className="emaar-masked-svg"
            viewBox="0 0 1400 260"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="emaar-brand-text-clip">
                <text
                  x="50%"
                  y="54%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  textLength="1340"
                  lengthAdjust="spacingAndGlyphs"
                  className="emaar-clip-typography"
                >
                  EmaarKarachi.Pk
                </text>
              </clipPath>
            </defs>

            {/* Video clipped strictly inside EmaarKarachi.Pk */}
            <foreignObject
              x="0"
              y="0"
              width="1400"
              height="260"
              clipPath="url(#emaar-brand-text-clip)"
            >
              {!videoFailed && !prefersReducedMotion ? (
                <video
                  ref={videoRef}
                  className="emaar-masked-video"
                  src={videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onError={() => setVideoFailed(true)}
                />
              ) : (
                <div className="emaar-video-fallback" />
              )}
            </foreignObject>

            {/* Subtle White Rim Outline so letters pop cleanly against red/black bg */}
            <text
              x="50%"
              y="54%"
              dominantBaseline="middle"
              textAnchor="middle"
              textLength="1340"
              lengthAdjust="spacingAndGlyphs"
              className="emaar-clip-typography"
              fill="none"
              stroke="rgba(255, 255, 255, 0.28)"
              strokeWidth="2"
            >
              EmaarKarachi.Pk
            </text>
          </svg>
        </div>

        {/* Minimalist Luxury Divider */}
        <div className="emaar-intro-divider" />

        {/* Welcome Typography */}
        <div className="emaar-welcome-block">
          <h1 className="emaar-welcome-title">WELCOME TO EMAAR KARACHI</h1>
          <p className="emaar-welcome-tagline">WHERE LUXURY MEETS THE SEA</p>
        </div>
      </div>

      {/* Skip Intro Option */}
      <button
        type="button"
        onClick={finishIntro}
        className="emaar-skip-btn"
        aria-label="Skip Intro Animation"
      >
        Skip Intro <span>→</span>
      </button>
    </div>
  );
}