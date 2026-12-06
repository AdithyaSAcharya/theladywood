"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Magnetic } from "@/components/ui/Magnetic";
import type { NavItem } from "@/types/content";

interface MainNavProps {
  items: NavItem[];
}

const BAR =
  "absolute left-0 h-0.5 w-full bg-current transition-[translate,rotate,scale,opacity] duration-500 ease-(--ease-out-expo)";

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MainNav({ items }: MainNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu after navigating.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
        <ul className="flex items-center gap-7">
          {items.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`link-draw pb-0.5 font-display text-xl font-bold tracking-wide uppercase hover:text-ember ${
                    active ? "text-ember" : "text-bone"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Magnetic>
          <Link href="/contact" className={`${buttonClass("primary")} min-h-11! px-5!`}>
            Book the band
          </Link>
        </Magnetic>
      </nav>

      <button
        type="button"
        className="grid size-12 place-items-center text-bone lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {/* Three bars that fold into a cross. */}
        <span aria-hidden="true" className="relative block h-4 w-7">
          <span className={`${BAR} top-0 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`${BAR} top-[7px] ${open ? "scale-x-0 opacity-0" : ""}`} />
          <span className={`${BAR} top-[14px] ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </span>
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] animate-menu-in overflow-y-auto border-t border-line bg-pine-deep lg:hidden"
        >
          <nav aria-label="Mobile" className="flex min-h-full flex-col px-5 pt-4 pb-16 sm:px-8">
            <ul className="flex-1">
              {items.map((item, index) => {
                const active = isActive(pathname, item.href);
                return (
                  <li
                    key={item.href}
                    className="animate-fade-up border-b border-line"
                    style={{ animationDelay: `${120 + index * 55}ms` }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-center justify-between py-4 font-display text-5xl font-extrabold uppercase ${
                        active ? "text-ember" : "text-bone"
                      }`}
                    >
                      {item.label}
                      <Icon
                        name="arrow-right"
                        size={28}
                        className="transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-1.5"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/contact" className={`${buttonClass("primary")} mt-8 w-full animate-fade-up anim-delay-500`}>
              Book the band
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
