"use strict";
const root = document.documentElement;
const layout = document.querySelector(".layout");
const menu = document.getElementById("menu");
const theme = document.getElementById("theme");
const fullscreen = document.getElementById("fullscreen");
const mobile = matchMedia("(max-width: 760px)");

function setTheme(value) {
  root.dataset.theme = value;
  theme.textContent = value === "dark" ? "Sport Dark" : "Ice Light";
  theme.setAttribute("aria-pressed", String(value === "dark"));
  document.querySelector('meta[name="theme-color"]').content = value === "dark" ? "#08182D" : "#F0F4F9";
}

try {
  if (localStorage.getItem("km-sport-theme") === "light") setTheme("light");
} catch {}

theme.onclick = () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  try { localStorage.setItem("km-sport-theme", root.dataset.theme); } catch {}
};

function setMenu(open) {
  layout.classList.toggle("nav-collapsed", !open);
  menu.setAttribute("aria-expanded", String(open));
}
setMenu(!mobile.matches);
mobile.addEventListener("change", () => setMenu(!mobile.matches));
menu.onclick = () => setMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mobile.matches && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await root.requestFullscreen();
  } catch {
    document.getElementById("load-status").append(" · Полноэкранный режим недоступен.");
  }
};
document.addEventListener("fullscreenchange", () => {
  const active = Boolean(document.fullscreenElement);
  const label = active ? "Выйти из полноэкранного режима" : "Полноэкранный режим";
  fullscreen.setAttribute("aria-pressed", String(active));
  fullscreen.setAttribute("aria-label", label);
  fullscreen.title = label;
});
