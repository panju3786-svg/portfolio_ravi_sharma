export type BackgroundMode = "video" | "ambient" | "static";

export const backgroundConfig: { mode: BackgroundMode } = {
  mode: "ambient",
};

export const siteImages = {
  hero: "/images/ravi-sharma-hero.jpg",
  heroPoster: "/images/hero-poster.jpg",
  portrait: "/images/ravi-sharma-portrait.jpg",
  temple: "/images/temple-service-1.jpg",
  grihapravesam: "/images/grihapravesam-1.jpg",
  homam: "/images/homam-1.jpg",
  kumbabishekam: "/images/kumbabishekam-1.jpg",
  pooja: "/images/pooja-1.jpg",
  community: "/images/rotary-community-service-1.jpg",
} as const;

export const heroVideo = {
  webm: "/videos/hero-bg.webm",
  mp4: "/videos/hero-bg.mp4",
  poster: siteImages.heroPoster,
} as const;

export const imageSectionFlags = {
  showGallery: true,
  showCommunity: true,
} as const;
