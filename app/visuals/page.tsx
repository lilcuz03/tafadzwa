import type { Metadata } from "next";
import Image from "next/image";
import { CATEGORIES, SHOTS } from "@/lib/visuals";
import { SITE_URL } from "@/lib/site";
import s from "./visuals.module.css";

const TITLE = "Wedding, Portrait & Event Photographer in Durban";
const DESCRIPTION =
  "Durban photography and videography by taachii: weddings, portraits and events. Message on WhatsApp to check your date.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/visuals" },
  openGraph: {
    type: "website",
    siteName: "taachii",
    locale: "en_ZA",
    url: "/visuals",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const NOTES = {
  Weddings: "The ceremony, the families and the dance floor.",
  Portraits: "Solo, couple, graduation and brand portraits.",
  Events: "Parties, launches and community days.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Photography and videography",
  description: DESCRIPTION,
  url: `${SITE_URL}/visuals`,
  areaServed: "Durban",
  provider: { "@id": `${SITE_URL}/#business` },
};

const whatsapp = (category: string) =>
  `https://wa.me/27813532248?text=${encodeURIComponent(
    `Hi Taffy, I'd like to book a shoot (${category}).`,
  )}`;

export default function Visuals() {
  const cover = SHOTS[0];

  return (
    <main className={s.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className={s.hero}>
        <div>
          <h1 className={s.title}>Photography and video</h1>
          <p className={s.lead}>
            Weddings, portraits and events, shot in Durban.
          </p>
          <nav
            aria-label="Categories"
            className={s.jump}
          >
            {CATEGORIES.map((c) => (
              <a
                key={c}
                href={`#${c.toLowerCase()}`}
              >
                {c}
              </a>
            ))}
          </nav>
        </div>

        <div className={s.finder}>
          {cover && (
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              priority
              sizes="(min-width:900px) 50vw, 100vw"
              className={s.photo}
            />
          )}
          <span
            className={s.corners}
            aria-hidden="true"
          />
          <span
            className={s.af}
            aria-hidden="true"
          />
          <span
            className={s.rec}
            aria-hidden="true"
          >
            REC
          </span>
        </div>
      </div>

      {CATEGORIES.map((c) => {
        const shots = SHOTS.filter((shot) => shot.category === c);
        return (
          <section
            key={c}
            id={c.toLowerCase()}
            className={s.section}
          >
            <div className={s.head}>
              <div>
                <h2 className={s.h2}>{c}</h2>
                <p className={s.note}>{NOTES[c]}</p>
              </div>
              <a
                className={s.book}
                href={whatsapp(c)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a shoot on WhatsApp
              </a>
            </div>

            <div
              className={s.strip}
              tabIndex={0}
              role="group"
              aria-label={`${c} gallery`}
            >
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
                        sizes="(min-width:900px) 25vw, 78vw"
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
    </main>
  );
}
