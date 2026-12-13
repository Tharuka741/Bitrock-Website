"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/content/home";
import { Logo } from "@/components/ui/Logo";
import { SlideArrow } from "@/components/ui/ButtonLink";

/**
 * Sticky top bar shared by every page. It is rendered at the top of each
 * page's dark hero: a spacer keeps the hero's layout, and the bar itself is
 * fixed to the viewport. At the top of the page it is transparent and full
 * height (`--header-h`). Further down it hides while scrolling down and slides
 * back in, solid ink and slim (`--header-slim`), as soon as the user scrolls
 * up. `--header-slim` is also the `scroll-padding-top` (globals.css), so
 * anchor jumps never end up under the bar.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let lastY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      setScrolled(y > 8);
      if (y <= 8) setHidden(false);
      // Small threshold so trackpad jitter doesn't flicker the bar.
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      else return; // keep lastY until the movement is big enough
      lastY = y;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <div className="h-(--header-h) shrink-0" aria-hidden="true" />
      <header
        data-scrolled={scrolled}
        data-hidden={hidden}
        className="site-header fixed inset-x-0 top-0 z-50 text-paper"
      >
        <div className="site-header-bar mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3 px-5 desk:gap-6 desk:px-10">
          <Link href="/" aria-label="Bitrock home" className="text-paper no-underline hover:text-paper">
            <Logo alt="" priority className="h-6 desk:h-7" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-5 text-[15px] font-semibold desk:flex">
            {navLinks.map((l) => {
              // Child pages (e.g. a single case study) keep their section lit.
              const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className="head-link"
                >
                  <span className="head-mark" data-c="tl" aria-hidden="true" />
                  <span className="head-mark" data-c="br" aria-hidden="true" />
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <a href="#contact" className="btn-wipe px-[14.5px] py-[11.5px] text-sm desk:px-[20.5px] desk:text-[15px]">
            Work with us <SlideArrow />
          </a>
        </div>
      </header>
    </>
  );
}
