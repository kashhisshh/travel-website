import credits from "./photo-credits.json";

export interface PhotoCredit {
  title: string;
  author: string;
  licence: string;
  licence_url: string;
  page: string;
  width?: number;
  height?: number;
}

export const photoCredits = credits as Record<string, PhotoCredit>;

/** Path to a photograph. `full` for hero and scene layers, `card` for stop cards. */
export function photo(slug: string, size: "full" | "card" | "small" = "card"): string {
  return `/photos/${size}/${slug}.jpg`;
}

export function creditLine(slug: string): string {
  const c = photoCredits[slug];
  return c ? `${c.author} / ${c.licence}` : "";
}

export function creditPage(slug: string): string {
  return photoCredits[slug]?.page ?? "";
}

/** Which photograph belongs to which stop. */
export const STOP_PHOTO: Record<string, string> = {
  manali: "manali",
  "atal-tunnel": "atal",
  sissu: "sissu",
  tandi: "keylong",
  keylong: "keylong",
  jispa: "jispa",
  darcha: "darcha",
  zingzingbar: "baralacha",
  baralacha: "baralacha",
  sarchu: "sarchu",
  "gata-loops": "gata",
  "nakee-la": "gata",
  "lachulung-la": "gata",
  pang: "pang",
  "more-plains": "more",
  "tanglang-la": "tanglang",
  upshi: "upshi",
  karu: "upshi",
  leh: "leh",
};
