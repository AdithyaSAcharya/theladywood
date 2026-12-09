"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { MemberHighlight, Stat } from "@/types/content";

interface MemberTabsProps {
  slug: string;
  bio: string[];
  instruments: string[];
  keyFact?: Stat;
  photoCredit?: string;
  highlights: MemberHighlight[];
}

const STORY: MemberHighlight = { label: "Story", title: "Story" };

/**
 * A member's profile, one section at a time: her story first, then each
 * section of the band profile (film credits, artists, stages, awards).
 * Every panel is in the HTML; only the chosen one is shown, so the page
 * fits on one screen.
 */
export function MemberTabs({ slug, bio, instruments, keyFact, photoCredit, highlights }: MemberTabsProps) {
  const sections = [STORY, ...highlights];
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  // True while the shown panel has more below its visible part (short screens).
  const [more, setMore] = useState(false);

  const checkMore = () => {
    const panel = panelRefs.current[active];
    setMore(Boolean(panel && panel.scrollTop + panel.clientHeight < panel.scrollHeight - 4));
  };

  useEffect(() => {
    checkMore();
    window.addEventListener("resize", checkMore);
    return () => window.removeEventListener("resize", checkMore);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-run only when the shown panel changes
  }, [active]);

  const id = (index: number, part: "tab" | "panel") => `${slug}-${part}-${index}`;

  function select(index: number) {
    const next = (index + sections.length) % sections.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: sections.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(moves[event.key]);
  }

  return (
    <div className="relative flex h-full min-h-0 flex-col">
      <div
        role="tablist"
        aria-label="Profile sections"
        onKeyDown={handleKeyDown}
        className="-mx-1 flex shrink-0 animate-fade-in flex-wrap gap-x-1 px-1 anim-delay-300"
      >
        {sections.map((section, index) => {
          const selected = index === active;
          const count = section.names?.length;
          return (
            <button
              key={section.label}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={id(index, "tab")}
              aria-selected={selected}
              aria-controls={id(index, "panel")}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={`relative flex min-h-11 shrink-0 items-center gap-1.5 px-3 font-display text-lg font-bold tracking-wide uppercase transition-colors sm:text-xl short:text-lg ${
                selected ? "text-bone" : "text-bone-dim hover:text-bone"
              }`}
            >
              {section.label}
              {count && <span className="font-sans text-xs font-semibold text-ember tabular-nums">{count}</span>}
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 bottom-1 h-0.5 origin-left bg-ember transition-transform duration-500 ease-(--ease-out-expo) ${
                  selected ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>
      <div aria-hidden="true" className="h-px shrink-0 bg-line" />

      {sections.map((section, index) => (
        <div
          key={section.label}
          role="tabpanel"
          id={id(index, "panel")}
          aria-labelledby={id(index, "tab")}
          tabIndex={0}
          hidden={index !== active}
          ref={(element) => {
            panelRefs.current[index] = element;
          }}
          onScroll={index === active ? checkMore : undefined}
          className="min-h-0 flex-1 [scrollbar-width:thin] overflow-y-auto overscroll-contain pt-5 focus-visible:outline-offset-4 short:pt-3"
        >
          {index === 0 ? (
            <StoryPanel bio={bio} instruments={instruments} keyFact={keyFact} photoCredit={photoCredit} />
          ) : (
            <HighlightPanel section={section} />
          )}
        </div>
      ))}

      {/* Hints at more content below, on screens too short to show a panel whole. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-pine to-transparent transition-opacity duration-300 ${
          more ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

function StoryPanel({ bio, instruments, keyFact, photoCredit }: Omit<MemberTabsProps, "slug" | "highlights">) {
  return (
    <div className="space-y-5 short:space-y-3">
      <div className="space-y-3 text-base leading-relaxed text-bone/90 sm:text-lg short:space-y-2 short:text-[0.9375rem] short:leading-normal">
        {bio.map((paragraph, index) => (
          <p key={index} className="animate-fade-up" style={delay(index)}>
            {paragraph}
          </p>
        ))}
      </div>
      <div className="flex animate-fade-up flex-wrap items-end gap-x-10 gap-y-4" style={delay(bio.length)}>
        {keyFact && (
          <p className="flex items-end gap-3">
            <span className="font-display text-5xl leading-none font-black text-ember sm:text-6xl short:text-4xl">
              {keyFact.value}
            </span>
            <span className="max-w-44 pb-1 text-sm leading-snug text-bone-dim">{keyFact.label}</span>
          </p>
        )}
        <ul className="flex flex-wrap gap-2" aria-label="Instruments">
          {instruments.map((instrument) => (
            <li
              key={instrument}
              className="border-2 border-line px-3 py-1 font-display text-lg font-bold uppercase short:text-base"
            >
              {instrument}
            </li>
          ))}
        </ul>
      </div>
      {photoCredit && <p className="text-sm text-bone-dim lg:hidden">Photo: {photoCredit}</p>}
    </div>
  );
}

function HighlightPanel({ section }: { section: MemberHighlight }) {
  return (
    <div>
      <h2 className="animate-fade-in font-sans text-sm font-semibold tracking-normal text-ember normal-case">
        {section.title}
      </h2>
      {section.names && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {section.names.map((name, index) => (
            <li
              key={name}
              className="animate-fade-up border border-line bg-pine-deep/60 px-3 py-1.5 font-display text-lg leading-tight font-bold uppercase sm:text-2xl max-sm:short:py-1 max-sm:short:text-base"
              style={delay(index, 40)}
            >
              {name}
            </li>
          ))}
        </ul>
      )}
      {section.points && (
        <ul className="mt-4 space-y-3 short:mt-3 short:space-y-2">
          {section.points.map((point, index) => (
            <li
              key={point}
              className="flex animate-fade-up gap-3 text-base leading-relaxed text-bone/90 sm:text-lg short:text-[0.9375rem] short:leading-normal"
              style={delay((section.names?.length ?? 0) + index, 60)}
            >
              <span aria-hidden="true" className="mt-[0.7em] h-0.5 w-4 shrink-0 bg-ember" />
              {point}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Staggers the entrance of the items in a panel. */
function delay(index: number, stepMs = 90): CSSProperties {
  return { animationDelay: `${index * stepMs}ms` };
}
