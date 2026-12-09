import type { APIRoute } from "astro";
import { categories } from "../data/site";
import { getAiPosts, getGuides, getPicks, getVideos } from "../lib/content";

export const GET = (async ({ site }) => {
  const root = site ?? new URL("https://miniclub-play.pages.dev");
  const staticPaths = ["/", "/about/", "/ai/", "/disclosure/", "/guides/", "/picks/", "/videos/"];
  const [aiPosts, guides, picks, videos] = await Promise.all([getAiPosts(), getGuides(), getPicks(), getVideos()]);
  const pages = [
    ...staticPaths.map((path) => ({ path })),
    ...Object.keys(categories).map((category) => ({ path: `/picks/category/${category}/` })),
    ...aiPosts.map((post) => ({ path: `/ai/${post.id}/`, modified: post.data.updatedDate ?? post.data.pubDate })),
    ...guides.map((guide) => ({ path: `/guides/${guide.id}/`, modified: guide.data.updatedDate ?? guide.data.pubDate })),
    ...picks.map((pick) => ({ path: `/picks/${pick.id}/`, modified: pick.data.updatedDate ?? pick.data.pubDate })),
    ...videos.map((video) => ({ path: `/videos/${video.id}/`, modified: video.data.pubDate })),
  ];
  const entries = pages.map(({ path, modified }) => {
    const location = new URL(path, root).href.replace(/&/g, "&amp;");
    return `<url><loc>${location}</loc>${modified ? `<lastmod>${modified.toISOString().slice(0, 10)}</lastmod>` : ""}</url>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}) satisfies APIRoute;
