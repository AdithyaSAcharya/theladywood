import type { CSSProperties } from "react";
import { SITE_CONFIG } from "@/config/site";

type Effect = (typeof SITE_CONFIG.taglineHighlights)[number]["effect"];

interface Word {
  text: string;
  effect?: Effect;
  /** Which highlight the word belongs to, so a phrase stays in one wrapper. */
  group: number;
  /** Position in the tagline, which sets when the word appears. */
  order: number;
}

const START_MS = 550;
const STEP_MS = 55;
/** Matches the length of the word-in animation in motion.css. */
const WORD_IN_MS = 900;

/** Splits the tagline into words and tags each one with the highlight it falls in. */
function toWords(text: string): Word[] {
  const ranges = SITE_CONFIG.taglineHighlights
    .map(({ phrase, effect }) => ({ start: text.indexOf(phrase), end: text.indexOf(phrase) + phrase.length, effect }))
    .filter((range) => range.start >= 0);

  return [...text.matchAll(/\S+/g)].map((match, order) => {
    const index = ranges.findIndex((range) => match.index >= range.start && match.index < range.end);
    return { text: match[0], effect: ranges[index]?.effect, group: index, order };
  });
}

/** Groups neighbouring words of the same highlight; plain words stay on their own. */
function toGroups(words: Word[]): Word[][] {
  const groups: Word[][] = [];
  for (const word of words) {
    const last = groups.at(-1);
    if (word.effect && last?.[0].effect && last[0].group === word.group) last.push(word);
    else groups.push([word]);
  }
  return groups;
}

const delay = (index: number) => START_MS + index * STEP_MS;

/**
 * The band's tagline, revealed word by word. Highlighted phrases get their own
 * effect: an underline that draws in, a travelling shimmer, or a kick-drum beat.
 */
export function Tagline({ className = "" }: { className?: string }) {
  const groups = toGroups(toWords(SITE_CONFIG.tagline));

  return (
    <p className={`tagline ${className}`}>
      {groups.map((group, groupIndex) => {
        const words = group.map((word, wordIndex) => (
          <span key={word.order}>
            {wordIndex > 0 && " "}
            <span className="tagline-word" style={{ "--d": `${delay(word.order)}ms` } as CSSProperties}>
              {word.text}
            </span>
          </span>
        ));
        const effect = group[0].effect;
        const lastOrder = group[group.length - 1].order;
        return (
          <span key={group[0].order}>
            {groupIndex > 0 && " "}
            {effect ? (
              <span
                className={`tagline-${effect}`}
                style={{ "--d-end": `${delay(lastOrder) + WORD_IN_MS}ms` } as CSSProperties}
              >
                {words}
              </span>
            ) : (
              words
            )}
          </span>
        );
      })}
    </p>
  );
}
