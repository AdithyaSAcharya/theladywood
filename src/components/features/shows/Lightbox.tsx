"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import type { ShowPhoto } from "@/types/content";

interface LightboxProps {
  photos: ShowPhoto[];
  /** Shown under every photo, e.g. the show's name. */
  caption: string;
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/** Full-screen viewer built on <dialog>: focus trap, Escape and backdrop close come from the browser. */
export function Lightbox({ photos, caption, index, onIndexChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photo = photos[index];
  const count = photos.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    // No cleanup: removing the element ends the modal state, and closing here
    // would fire onClose during React's development double-run of effects.
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onIndexChange((index + 1) % count);
      if (event.key === "ArrowLeft") onIndexChange((index - 1 + count) % count);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, count, onIndexChange]);

  if (!photo) return null;

  const navButton =
    "grid size-12 place-items-center bg-bone/10 text-bone transition-colors hover:bg-ember hover:text-pine-deep";

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && dialogRef.current?.close()}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-pine-deep/95 p-0 text-bone backdrop:bg-black/80"
    >
      <div className="flex h-full animate-fade-in flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="text-sm text-bone-dim" aria-live="polite">
            {index + 1} / {count}
          </p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className={navButton}
            aria-label="Close photo viewer"
            autoFocus
          >
            <Icon name="close" size={24} />
          </button>
        </div>

        <figure className="relative mx-4 min-h-0 flex-1 sm:mx-20">
          <Image
            key={photo.src.src}
            src={photo.src}
            alt={photo.alt}
            fill
            placeholder="blur"
            sizes="100vw"
            className="animate-fade-in object-contain"
          />
        </figure>

        <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => onIndexChange((index - 1 + count) % count)}
            className={navButton}
            aria-label="Previous photo"
          >
            <Icon name="chevron-left" size={24} />
          </button>
          <p className="text-center font-medium">{caption}</p>
          <button
            type="button"
            onClick={() => onIndexChange((index + 1) % count)}
            className={navButton}
            aria-label="Next photo"
          >
            <Icon name="chevron-right" size={24} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
