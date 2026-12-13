import Image from "next/image";
import Link from "next/link";
import { SlideArrow } from "@/components/ui/ButtonLink";
import { contact, footerColumns, socials } from "@/content/home";
import { Logo, Wordmark } from "@/components/ui/Logo";

const heading = "mb-2 font-display text-xl font-bold text-paper wdth-106";

export function SiteFooter() {
  return (
    <footer id="site-footer" className="relative overflow-hidden bg-ink px-4 pt-[72px] pb-7 text-mist desk:px-7">
      <Image src="/images/footer.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-ink/35" />

      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[20px] border border-mist/18 bg-ink-2/72 backdrop-blur-[14px]">
        <div className="grid grid-cols-1 gap-12 px-6 pt-14 desk:grid-cols-[1.6fr_repeat(3,minmax(0,1fr))] desk:px-[88px] desk:pt-[88px]">
          <div>
            <Logo className="h-[34px]" />
            <p className="mt-6 max-w-[380px] text-lg leading-[1.55] text-mist">
              Market research and corporate strategy for better business decisions. Based in Colombo, working across
              South Asia and beyond.
            </p>
            <div className="mt-8 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={`Bitrock on ${s.label}`}
                  className="flex size-11 items-center justify-center rounded-full bg-mist text-[15px] font-extrabold text-ink no-underline transition-colors hover:bg-orange hover:text-ink"
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3 text-base">
              <div className={heading}>{col.title}</div>
              {col.links.map((l) => (
                <Link key={l.label} href={l.href} className="nav-link">
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}

          <div className="flex flex-col gap-3 text-base">
            <div className={heading}>Contact</div>
            <address className="not-italic">
              {contact.address[0]}
              <br />
              {contact.address[1]}
            </address>
            <a className="nav-link" href={contact.phoneHref}>
              {contact.phone}
            </a>
            <span className="text-stone">{contact.email}</span>
            <a
              href="#contact"
              className="btn-wipe mt-2 self-start px-[16.5px] py-[10.5px] text-[15px]"
            >
              Request a proposal <SlideArrow />
            </a>
          </div>
        </div>

        <div className="mx-6 mt-16 flex flex-wrap justify-between gap-3 border-t border-mist/14 py-[22px] text-sm text-stone desk:mx-[88px]">
          <span>© 2026 Bitrock. All rights reserved.</span>
          <span className="eyebrow text-orange">PUSHING LIMITS · REDEFINING STANDARDS</span>
          <span className="flex gap-6">
            <a className="nav-link text-stone!" href="#top">Privacy</a>
            <a className="nav-link text-stone!" href="#top">Terms</a>
            <a className="nav-link text-stone!" href="#top">Back to top ↑</a>
          </span>
        </div>

        <div className="@container overflow-hidden px-6 pt-2 desk:px-10" aria-hidden="true">
          <Wordmark className="-mb-[0.12em] flex w-full justify-center text-[15cqw] text-paper opacity-20" />
        </div>
      </div>
    </footer>
  );
}
