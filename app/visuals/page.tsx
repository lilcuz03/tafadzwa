import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import VisualsTabs from "./VisualsTabs";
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Photography and videography",
  description: DESCRIPTION,
  url: `${SITE_URL}/visuals`,
  areaServed: "Durban",
  provider: { "@id": `${SITE_URL}/#business` },
};

export default function Visuals() {
  return (
    <main className={s.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <h1 className={s.title}>Photography and video</h1>
      <p className={s.lead}>Weddings, portraits and events, shot in Durban.</p>

      <VisualsTabs />
    </main>
  );
}
