import type { MetadataRoute } from "next";
import { ANATOMICAL_SYSTEMS } from "@/data/systems";
import { ALL_SPECIMENS } from "@/data/specimens";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://corvant.example.org";
  const staticRoutes = [
    "",
    "/atlas",
    "/systems",
    "/specimens",
    "/microscopic",
    "/labs/physiology",
    "/labs/biomechanics",
    "/imaging",
    "/catalogue",
    "/search",
    "/learn",
    "/about",
  ].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" || route === "/atlas" ? 1.0 : 0.8,
  }));

  const systemRoutes = ANATOMICAL_SYSTEMS.map((s) => ({
    url: `${base}/systems/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const specimenRoutes = ALL_SPECIMENS.map((s) => ({
    url: `${base}/specimens/${s.id}`,
    changeFrequency: "monthly" as const,
    priority: s.id === "femur" ? 0.9 : 0.65,
  }));

  return [...staticRoutes, ...systemRoutes, ...specimenRoutes];
}
