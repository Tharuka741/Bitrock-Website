import Link from "next/link";
import { navLinks } from "@/content/home";
import { Logo } from "@/components/ui/Logo";
import { Arrow, ButtonLink } from "@/components/ui/ButtonLink";

/** Top bar shared by every page. Sits inside each page's dark hero. */
export function SiteHeader() {
  return (
    <header className="relative mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3 px-5 py-7 desk:gap-6 desk:px-10">
      <Link href="/" aria-label="Bitrock home" className="text-paper no-underline hover:text-paper">
        <Logo alt="" priority className="h-6 desk:h-7" />
      </Link>
      <nav aria-label="Main" className="hidden gap-8 text-[15px] font-semibold desk:flex">
        {navLinks.map((l) => (
          <Link key={l.href} href={l.href} className="nav-link">
            {l.label}
          </Link>
        ))}
      </nav>
      <ButtonLink href="#contact" size="sm" className="max-desk:px-4 max-desk:text-sm">
        Request a proposal <Arrow />
      </ButtonLink>
    </header>
  );
}
