import { defineConfig } from "astro/config";

// 正式網域確定後，把 site 改成你的網址（例如 https://miniclubplay.com）
export default defineConfig({
  site: "https://miniclub-play-site.pages.dev",
  trailingSlash: "ignore",
});
