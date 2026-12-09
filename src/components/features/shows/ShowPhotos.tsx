"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/features/shows/Lightbox";
import { packRows } from "@/lib/photoRows";
import type { Show } from "@/types/content";

/**
 * A show's photos. From tablet up they sit in justified rows: every row is
 * full width and one height, so no photo is cropped. On phones they become a
 * swipeable strip. Any photo opens the full-screen viewer.
 */
export function ShowPhotos({ show }: { show: Show }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const aspects = show.photos.map((photo) => photo.src.width / photo.src.height);
  const rows = packRows(aspects);

  return (
    <>
      <div className="-mx-5 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:block sm:space-y-3 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
        {rows.map((row) => {
          const rowSum = row.reduce((total, index) => total + aspects[index], 0);
          return (
            // On phones the row wrapper drops out, so every photo joins the one strip.
            <div key={row[0]} className="contents sm:flex sm:gap-3">
              {row.map((index) => {
                const photo = show.photos[index];
                const share = aspects[index] / rowSum;
                return (
                  <button
                    key={photo.src.src}
                    type="button"
                    onClick={() => setOpenIndex(index)}
                    aria-label={`Open photo ${index + 1} of ${show.photos.length} from ${show.event}`}
                    style={{ "--ar": aspects[index] } as React.CSSProperties}
                    className="group relative block aspect-(--ar) h-[min(26rem,60svh)] shrink-0 snap-start overflow-hidden bg-pine-soft sm:h-auto sm:shrink sm:grow-(--ar) sm:basis-0"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      placeholder="blur"
                      sizes={`(min-width: 1024px) ${Math.round(58 * share)}vw, (min-width: 640px) ${Math.round(92 * share)}vw, ${Math.min(100, Math.round(aspects[index] * 110))}vw`}
                      className="object-cover transition-[scale] duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 grid size-10 scale-75 place-items-center bg-pine-deep/80 font-display text-sm font-black opacity-0 transition-[opacity,scale] duration-500 ease-(--ease-out-expo) group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      {openIndex !== null && (
        <Lightbox
          photos={show.photos}
          caption={`${show.event} · ${show.city}`}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}
