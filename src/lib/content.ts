import { getCollection } from "astro:content";

const byDate = <T extends { data: { pubDate: Date } }>(a: T, b: T) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

export async function getPicks() {
  return (await getCollection("picks", (e) => !e.data.draft)).sort(byDate);
}

export async function getVideos() {
  return (await getCollection("videos")).sort(byDate);
}

export async function getAiPosts() {
  return (await getCollection("ai", (e) => !e.data.draft)).sort(byDate);
}

export async function getGuides() {
  return (await getCollection("guides", (e) => !e.data.draft)).sort(byDate);
}
