"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { CATEGORIES, SHOTS } from "@/lib/visuals";
import s from "./visuals.module.css";

type Category = (typeof CATEGORIES)[number];

const NOTES: Record<Category, string> = {
  Weddings: "The ceremony, the families and the dance floor.",
  Portraits: "Solo, couple, graduation and brand portraits.",
  Events: "Parties, launches and community days.",
  Random: "Street shots, experiments and whatever caught my eye.",
};

const whatsapp = (category: Category) =>
  `https://wa.me/27813532248?text=${encodeURIComponent(
    category === "Random"
      ? "Hi Taffy, I'd like to book a shoot."
      : `Hi Taffy, I'd like to book a shoot (${category}).`,
  )}`;

// The open tab lives in the URL (#portraits), so it can be shared
const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};
const getHash = () => window.location.hash.slice(1);
const getServerHash = () => "";

export default function VisualsTabs() {
  const hash = useSyncExternalStore(subscribe, getHash, getServerHash);
  const active =
    CATEGORIES.find((c) => c.toLowerCase() === hash) ?? CATEGORIES[0];

  const select = (c: Category) => {
    window.history.replaceState(null, "", `#${c.toLowerCase()}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i =
      (CATEGORIES.indexOf(active) + step + CATEGORIES.length) %
      CATEGORIES.length;
    select(CATEGORIES[i]);
    document.getElementById(`tab-${CATEGORIES[i]}`)?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label="Categories"
        className={s.tabs}
        onKeyDown={onKeyDown}
      >
        {CATEGORIES.map((c) => (
          <button
            key={c}
            id={`tab-${c}`}
            type="button"
            role="tab"
            aria-selected={c === active}
            aria-controls={`panel-${c}`}
            tabIndex={c === active ? 0 : -1}
            onClick={() => select(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {CATEGORIES.map((c) => {
        const shots = SHOTS.filter((shot) => shot.category === c);
        return (
          <section
            key={c}
            id={`panel-${c}`}
            role="tabpanel"
            aria-labelledby={`tab-${c}`}
            hidden={c !== active}
            className={s.panel}
          >
            <div className={s.head}>
              <p className={s.note}>{NOTES[c]}</p>
              <a
                className={s.book}
                href={whatsapp(c)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a shoot on WhatsApp
              </a>
            </div>

            <div className={s.grid}>
              {shots.length === 0
                ? [1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className={s.frame}
                    >
                      Coming soon
                    </div>
                  ))
                : shots.map((shot) => {
                    const img = (
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(min-width:900px) 25vw, 50vw"
                        className={s.photo}
                      />
                    );
                    return (
                      <div
                        key={shot.src}
                        className={s.frame}
                      >
                        {shot.video ? (
                          <a
                            href={shot.video}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {img}
                            <span className={s.play}>Watch video</span>
                          </a>
                        ) : (
                          img
                        )}
                      </div>
                    );
                  })}
            </div>
          </section>
        );
      })}
    </>
  );
}
