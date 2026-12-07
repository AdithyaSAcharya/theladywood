/**
 * up    — fades in while rising
 * fade  — fades in
 * scale — fades in while growing slightly
 * clip  — wipes up from the bottom edge (photos)
 * rise  — slides up from behind a mask; put it inside an overflow-hidden parent (titles)
 * line  — draws from left to right; give it origin-left (dividers)
 * letter — drops in out of a blur with a slight tilt (letters of split text)
 * zoom  — settles from a close crop; put it inside a "clip" parent (photos)
 * word  — rises and tilts up out of its own mask (words of a split heading)
 * blur  — fades in out of a soft blur (words of a split paragraph)
 */
export type RevealVariant = "up" | "fade" | "scale" | "clip" | "rise" | "line" | "letter" | "zoom" | "word" | "blur";

type RevealAttributes = { "data-reveal": RevealVariant; "data-reveal-delay"?: string };

/**
 * Marks an element to animate in when it scrolls into view.
 * Spread onto any element: <div {...reveal("clip", 120)}>.
 * Keep it off elements that are already animated or transformed by CSS.
 */
export function reveal(variant: RevealVariant = "up", delayMs = 0): RevealAttributes {
  return delayMs > 0 ? { "data-reveal": variant, "data-reveal-delay": String(delayMs) } : { "data-reveal": variant };
}

type StaggerAttributes = { "data-reveal-stagger": RevealVariant; "data-reveal-step"?: string };

/** Marks a list whose direct children reveal one after another, stepMs apart. */
export function revealStagger(variant: RevealVariant = "up", stepMs?: number): StaggerAttributes {
  return stepMs
    ? { "data-reveal-stagger": variant, "data-reveal-step": String(stepMs) }
    : { "data-reveal-stagger": variant };
}

/**
 * Runs in the browser before first paint (inlined into <head>), so it must be
 * self-contained: no imports, no outer variables.
 *
 * It never changes attributes or classes on elements React renders, so it
 * can't cause hydration mismatches. Reveals use the Web Animations API, whose
 * end state (fill: "both") overrides the CSS that hides the element.
 */
function revealRuntime() {
  const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
  const STAGGER_MS = 90;
  const FRAMES: Record<string, Keyframe[]> = {
    up: [
      { opacity: 0, transform: "translateY(36px)" },
      { opacity: 1, transform: "none" },
    ],
    fade: [{ opacity: 0 }, { opacity: 1 }],
    scale: [
      { opacity: 0, transform: "scale(0.94)" },
      { opacity: 1, transform: "none" },
    ],
    clip: [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
    rise: [{ transform: "translateY(105%)" }, { transform: "none" }],
    line: [{ transform: "scaleX(0)" }, { transform: "none" }],
    letter: [
      { opacity: 0, transform: "translateY(0.45em) rotate(8deg)", filter: "blur(10px)" },
      { opacity: 1, transform: "none", filter: "blur(0)" },
    ],
    zoom: [{ transform: "scale(1.22)" }, { transform: "none" }],
    word: [
      { opacity: 0, transform: "translateY(110%) rotate(6deg)" },
      { opacity: 1, transform: "none" },
    ],
    blur: [
      { opacity: 0, transform: "translateY(0.3em)", filter: "blur(6px)" },
      { opacity: 1, transform: "none", filter: "blur(0)" },
    ],
  };
  const DURATION: Record<string, number> = { clip: 1200, line: 1200, zoom: 1800, letter: 900, word: 1100, blur: 800 };
  const SELECTOR = "[data-reveal],[data-reveal-stagger]";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return; // Hiding CSS only applies with no-preference, so content is already visible.

  if (!("IntersectionObserver" in window) || !("animate" in Element.prototype)) {
    const fallback = document.createElement("style");
    fallback.textContent =
      "[data-reveal],[data-reveal-stagger]>*,[data-reveal-item]{opacity:1!important;clip-path:none!important;transform:none!important}";
    document.head.appendChild(fallback);
    return;
  }

  function play(el: Element, variant: string, delay: number) {
    el.animate(FRAMES[variant] || FRAMES.up, {
      duration: DURATION[variant] || 950,
      delay: delay,
      easing: EASE,
      fill: "both",
    });
  }

  function show(el: HTMLElement) {
    const delay = Number(el.dataset.revealDelay || 0);
    if (el.dataset.reveal !== undefined) play(el, el.dataset.reveal, delay);
    if (el.dataset.revealStagger !== undefined) {
      // Items marked data-reveal-item (e.g. letters grouped into words) take the
      // place of direct children, so the wrappers between them can stay put.
      const items = el.querySelectorAll("[data-reveal-item]");
      const children = items.length > 0 ? items : el.children;
      const step = Number(el.dataset.revealStep || STAGGER_MS);
      for (let i = 0; i < children.length; i++) {
        play(children[i], el.dataset.revealStagger, delay + i * step);
      }
    }
  }

  const seen = new WeakSet<Element>();
  // Observed element -> the elements it reveals.
  const pending = new Map<Element, HTMLElement[]>();
  const io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        (pending.get(entry.target) || []).forEach(show);
        pending.delete(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );

  function watch(el: HTMLElement) {
    if (seen.has(el)) return;
    seen.add(el);
    // A "rise" starts pushed out of its overflow-hidden mask, and a "zoom" sits inside
    // a clipped parent, so neither intersects on its own: watch the parent instead.
    const masked = el.dataset.reveal === "rise" || el.dataset.reveal === "zoom";
    const target = masked && el.parentElement ? el.parentElement : el;
    const list = pending.get(target);
    if (list) list.push(el);
    else {
      pending.set(target, [el]);
      io.observe(target);
    }
  }

  function scan(root: Element) {
    if (root.matches(SELECTOR)) watch(root as HTMLElement);
    root.querySelectorAll<HTMLElement>(SELECTOR).forEach(watch);
  }

  // Catches elements as the HTML streams in, and pages rendered on navigation.
  new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      mutation.addedNodes.forEach(function (node) {
        if (node.nodeType === 1) scan(node as Element);
      });
    });
  }).observe(document.documentElement, { childList: true, subtree: true });

  document.addEventListener("DOMContentLoaded", function () {
    scan(document.documentElement);
  });
}

export const REVEAL_SCRIPT = `(${revealRuntime.toString()})();`;

/** Shows everything when JavaScript is off. */
export const REVEAL_NOSCRIPT_CSS =
  "<style>[data-reveal],[data-reveal-stagger]>*,[data-reveal-item]{opacity:1!important;clip-path:none!important;transform:none!important}</style>";
