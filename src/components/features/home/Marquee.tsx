interface MarqueeProps {
  items: string[];
}

/** The page's one moving element: a ticker of what the band plays. Stops for reduced-motion users. */
export function Marquee({ items }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center font-display text-3xl font-black whitespace-nowrap uppercase sm:text-4xl"
        >
          <span className="px-6">{item}</span>
          <span aria-hidden="true" className="text-pine-deep/50">
            ✺
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="overflow-hidden border-y border-pine-deep bg-ember py-4 text-pine-deep">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
