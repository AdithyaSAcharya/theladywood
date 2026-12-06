"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/features/gallery/Lightbox";
import { reveal } from "@/lib/motion/reveal";
import type { GalleryCategory, GalleryImage } from "@/types/content";

type Filter = GalleryCategory | "all";

interface GalleryGridProps {
  images: GalleryImage[];
  categories: { value: GalleryCategory; label: string }[];
}

export function GalleryGrid({ images, categories }: GalleryGridProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = filter === "all" ? images : images.filter((image) => image.category === filter);
  const filters: { value: Filter; label: string }[] = [{ value: "all", label: "All" }, ...categories];

  return (
    <>
      <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap gap-2">
        {filters.map((option) => {
          const count =
            option.value === "all" ? images.length : images.filter((image) => image.category === option.value).length;
          const active = filter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option.value)}
              className={`min-h-11 border-2 px-5 font-display text-lg font-extrabold uppercase transition-[color,background-color,border-color,scale] active:scale-95 ${
                active ? "border-ember bg-ember text-pine-deep" : "border-line hover:border-bone"
              }`}
            >
              {option.label} <span className="ml-1 opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visible.map((image, index) => (
          <li key={image.id} className="mb-4 break-inside-avoid" {...reveal("up", (index % 3) * 80)}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group relative block w-full overflow-hidden text-left"
              aria-label={`Open photo: ${image.caption}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 translate-y-3 bg-linear-to-t from-pine-deep/90 to-transparent px-4 pt-10 pb-3 text-sm font-medium opacity-0 transition-[opacity,translate] duration-500 ease-(--ease-out-expo) group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                {image.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox images={visible} index={openIndex} onIndexChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </>
  );
}
