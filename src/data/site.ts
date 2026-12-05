export const site = {
  name: "MiniClub Play",
  tagline: "生活好物 × 影片開箱 × AI 小知識",
  description:
    "MiniClub Play 的生活好物開箱、YouTube 影片與 AI 知識分享。只寫實際用過的東西，分潤連結一律清楚標示。",
  youtube: "https://www.youtube.com/@miniclub_play",
};

// 好物分類：新增分類只要在這裡加一行
export const categories: Record<string, { name: string; blurb: string; emoji: string }> = {
  "tech-gear": { name: "3C 隨身", blurb: "行動電源、充電線與每天帶出門的小幫手", emoji: "🔋" },
  "kids-toys": { name: "親子玩具", blurb: "孩子玩得久、大人也看得順眼的玩具", emoji: "🧸" },
  home: { name: "居家生活", blurb: "讓家裡更順手的日常用品", emoji: "🏠" },
  outdoor: { name: "戶外出遊", blurb: "出門玩、旅行用得到的好物", emoji: "⛺" },
};

// AI 主題：新增主題只要在這裡加一行
export const aiTopics: Record<string, { name: string }> = {
  basics: { name: "AI 入門" },
  "daily-use": { name: "生活應用" },
  tools: { name: "工具筆記" },
};

export function categoryName(key: string) {
  return categories[key]?.name ?? key;
}

export function topicName(key: string) {
  return aiTopics[key]?.name ?? key;
}

export function formatDate(d: Date) {
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

// 中文約每分鐘 400 字
export function readingMinutes(body = "") {
  const text = body.replace(/<[^>]+>|[#>*_`\-\[\]()!]/g, "");
  return Math.max(1, Math.round(text.length / 400));
}

export function ytThumb(id: string, quality: "maxresdefault" | "hqdefault" = "maxresdefault") {
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}
