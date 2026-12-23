import type { MetadataRoute } from "next";
import { games } from "@/data/games";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://launchplay.ai";
  const routes = ["", "/games", "/about", "/support", "/contact", "/privacy", "/terms"].map(path => ({ url: `${base}${path || "/"}${path ? "/" : ""}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : .7 }));
  const gameRoutes = games.flatMap(game => [
    { url: `${base}/games/${game.slug}/`, changeFrequency: "monthly" as const, priority: .8 },
    ...(typeof game.privacy === "string" ? [] : [{ url: `${base}/games/${game.slug}/privacy/`, lastModified: new Date("2026-10-13"), changeFrequency: "yearly" as const, priority: .4 }]),
    { url: `${base}/games/${game.slug}/support/`, changeFrequency: "monthly" as const, priority: .5 },
  ]);
  return [...routes, ...gameRoutes,
    { url: `${base}/jellybreath/privacy/`, lastModified: new Date("2026-12-04"), changeFrequency: "yearly", priority: .4 },
    { url: `${base}/toy-car-rush/privacy/`, lastModified: new Date("2026-12-18"), changeFrequency: "yearly", priority: .4 },
    { url: `${base}/neon-hive/privacy/`, lastModified: new Date("2026-12-23"), changeFrequency: "yearly", priority: .4 },
  ];
}
