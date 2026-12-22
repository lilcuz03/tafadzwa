"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Add your own photos: put files in /public/shots and set `src`,
// e.g. { label: "Weddings", src: "/shots/wedding.jpg" }
const SHOTS: { label: string; src?: string }[] = [
  { label: "Weddings" },
  { label: "Functions" },
  { label: "Events" },
  { label: "Portraits" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function HeroStudio() {
  const [shot, setShot] = useState(0);
  const [secs, setSecs] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const clock = setInterval(() => setSecs((s) => s + 1), 1000);
    const cycle = setInterval(
      () => setShot((s) => (s + 1) % SHOTS.length),
      3200,
    );
    return () => {
      clearInterval(clock);
      clearInterval(cycle);
    };
  }, []);

  const current = SHOTS[shot];

  return (
    <div
      className="studio"
      aria-hidden="true"
    >
      <div className="studio-ring" />

      {/* Website */}
      <div
        className="studio-layer studio-web"
        style={{ "--depth": "10px" } as React.CSSProperties}
      >
        <div className="studio-card studio-float">
          <div className="studio-bar">
            <i />
            <i />
            <i />
            <span>ttfrech.co.za</span>
          </div>
          <div className="studio-site">
            <b>We Build Structures That Endure.</b>
            <em />
            <em />
            <u>Get a free quote</u>
            <div className="studio-tiles">
              <s />
              <s />
              <s />
            </div>
          </div>
        </div>
      </div>

      {/* Camera */}
      <div
        className="studio-layer studio-cam"
        style={{ "--depth": "24px" } as React.CSSProperties}
      >
        <div className="studio-card studio-float">
          <div
            key={shot}
            className={`studio-scene scene-${shot}`}
          >
            {current.src && (
              <Image
                src={current.src}
                alt=""
                fill
                sizes="(min-width:1024px) 320px, 70vw"
                className="object-cover"
              />
            )}
          </div>
          <div
            key={`flash-${shot}`}
            className="studio-flash"
          />
          <div className="studio-frame" />
          <div className="studio-focus" />
          <div className="studio-hud studio-hud-top">
            <span className="studio-rec">REC</span>
            <span>
              00:{pad(Math.floor(secs / 60) % 60)}:{pad(secs % 60)}
            </span>
          </div>
          <div className="studio-hud studio-hud-bottom">
            <strong key={shot}>{current.label}</strong>
            <span>f/1.8 · 1/250 · ISO 200</span>
          </div>
        </div>
      </div>

      {/* App */}
      <div
        className="studio-layer studio-app"
        style={{ "--depth": "40px" } as React.CSSProperties}
      >
        <div className="studio-card studio-float">
          <div className="studio-notch" />
          <div className="studio-hero-tile" />
          <em />
          <em />
          <u />
        </div>
      </div>
    </div>
  );
}
