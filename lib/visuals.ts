export const CATEGORIES = [
  "Weddings",
  "Portraits",
  "Events",
  "Random",
] as const;

export type Shot = {
  category: (typeof CATEGORIES)[number];
  src: string; // file in /public, e.g. "/visuals/wedding-01.jpg"
  alt: string;
  video?: string; // optional YouTube / Instagram link; src is then the thumbnail
};

// Add your work here. Only use shots your clients have agreed to show.
export const SHOTS: Shot[] = [
  // { category: "Weddings", src: "/visuals/wedding-01.jpg", alt: "Couple leaving the ceremony" },
];
