/** Scrolls back to the top and returns keyboard focus to the start of the header. */
export function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
}
