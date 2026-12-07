type SplitTextProps = {
  text: string;
  /** Split into words (default) or into letters, grouped by word so a word never breaks. */
  by?: "word" | "letter";
  /** Put each word in its own overflow-hidden mask, so it rises out of the line. */
  mask?: boolean;
};

/**
 * Splits text into pieces marked data-reveal-item, for a parent that uses
 * revealStagger(). The spaces stay real text, so the line wraps and reads
 * (and copies) normally.
 */
export function SplitText({ text, by = "word", mask = false }: SplitTextProps) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      {by === "letter" ? (
        <span className="inline-block whitespace-nowrap">
          {[...word].map((char, position) => (
            <span key={position} data-reveal-item="" className="inline-block">
              {char}
            </span>
          ))}
        </span>
      ) : mask ? (
        <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
          <span data-reveal-item="" className="inline-block">
            {word}
          </span>
        </span>
      ) : (
        <span data-reveal-item="" className="inline-block">
          {word}
        </span>
      )}
    </span>
  ));
}
