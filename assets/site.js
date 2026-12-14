// Bookmarks and App Store links from the original hash router.
const legacyRoutes = new Map([
  ["#/", "./"],
  ["#/contact", "support/"],
  ["#/support", "support/"],
  ["#/faq", "#faq"],
  ["#/pricing", "#pricing"],
  ["#/privacy", "privacy/"],
  ["#/terms", "terms/"],
  ["#comparison", "#pricing"],
]);
function resolveBookmark() {
  const target = legacyRoutes.get(location.hash);
  if (target)
    location.replace(new URL(target, document.querySelector(".brand").href));
}
resolveBookmark();
window.addEventListener("hashchange", resolveBookmark);

const toggle = document.querySelector(".menu");
const nav = document.getElementById("navigation");
toggle.addEventListener("click", () => {
  toggle.setAttribute(
    "aria-expanded",
    String(toggle.getAttribute("aria-expanded") !== "true"),
  );
});
nav.addEventListener("click", () =>
  toggle.setAttribute("aria-expanded", "false"),
);
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    toggle.offsetWidth &&
    toggle.getAttribute("aria-expanded") === "true"
  ) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }
});

document.getElementById("support-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = "SpendlyGo support — " + data.get("topic");
  const body = [
    data.get("message"),
    "",
    "Name: " + data.get("name"),
    "Reply email: " + data.get("email"),
    "Device: " + data.get("device"),
  ].join("\n");
  location.href =
    "mailto:spendlygo@outlook.com?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
});
