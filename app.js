const themeKey = "miniclub-theme";
const themeButtons = document.querySelectorAll("[data-theme-choice]");
function setTheme(theme) {
  const choice = theme === "noir" ? "noir" : "editorial";
  document.documentElement.dataset.theme = choice;
  themeButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.themeChoice === choice)));
  try { localStorage.setItem(themeKey, choice); } catch { /* Storage can be unavailable in private browsing. */ }
}
let storedTheme = "editorial";
try { storedTheme = localStorage.getItem(themeKey) || "editorial"; } catch { /* Keep the default. */ }
setTheme(storedTheme);
themeButtons.forEach((button) => button.addEventListener("click", () => setTheme(button.dataset.themeChoice)));

document.querySelectorAll("[data-video-id]").forEach((button) => {
  button.addEventListener("click", () => {
    const id = button.dataset.videoId;
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
    iframe.title = button.dataset.videoTitle || "YouTube 影片";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    button.replaceWith(iframe);
    iframe.focus();
  });
});
