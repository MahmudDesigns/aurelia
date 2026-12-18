import type { MetadataRoute } from "next";

const BASE = "https://aurelia-estates.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const anchors = ["#residences", "#atlas", "#tour", "#calculator", "#guides", "#viewing"];
  const now = new Date("2026-01-12");

  return [
    { url: BASE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...anchors.map((a) => {
      const primary = a === "#residences";
      return {
        url: `${BASE}/${a}`,
        lastModified: now,
        changeFrequency: (primary ? "weekly" : "monthly") as
          | "weekly"
          | "monthly",
        priority: primary ? 0.9 : 0.6,
      };
    }),
  ];
}
