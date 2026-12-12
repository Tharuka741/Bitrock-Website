"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { articles, formatDate, leadArticle, type Article, type ArticleKind } from "@/content/insights";
import { PlaceholderFlag, SectionRule } from "@/components/ui/SectionRule";
import { HoverArrow, HoverFrame } from "@/components/ui/HoverMarks";

const ALL = "All";
const filterLabels: Record<ArticleKind, string> = {
  Essay: "Essays",
  Brief: "Briefs",
  "Industry note": "Industry notes",
  Guide: "Guides",
};
const kinds = Object.keys(filterLabels).filter((k) => articles.some((a) => a.kind === k)) as ArticleKind[];

const linkClass =
  "photo-group group relative text-ink no-underline hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";

/** The latest article: large photo beside its title and summary. */
function LeadCard({ a }: { a: Article }) {
  return (
    <Link
      href={`/insights/${a.slug}`}
      className={`${linkClass} grid grid-cols-1 items-center gap-8 desk:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] desk:gap-14`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-mist sm:aspect-[16/10]">
        <Image src={a.image} alt="" fill sizes="(min-width: 900px) 60vw, 100vw" className="photo-zoom object-cover" />
        <span className="eyebrow absolute top-5 left-5 bg-orange px-2.5 py-1.5 text-[11px] text-ink">LATEST</span>
        <HoverArrow />
      </div>

      <div>
        <div className="eyebrow flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
          <span className="text-rust">{a.kind.toUpperCase()}</span>
          <span className="text-slate">{a.read} MIN READ</span>
        </div>
        <h2 className="mt-4 font-display text-[clamp(30px,3.2vw,46px)] leading-[1.08] font-extrabold wdth-108 transition-colors group-hover:text-rust">
          {a.title}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-slate">{a.summary}</p>
        <div className="mt-8 flex items-center justify-between gap-6 border-t border-mist pt-5">
          <span className="eyebrow text-[11px] text-slate">{formatDate(a.date)}</span>
          <span className="font-semibold">
            Read article <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
      <HoverFrame />
    </Link>
  );
}

/** Open, borderless article card: photo, type and read time, title, summary, date. */
function ArticleCard({ a }: { a: Article }) {
  return (
    <Link href={`/insights/${a.slug}`} className={`${linkClass} flex h-full flex-col`}>
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <Image
          src={a.image}
          alt=""
          fill
          sizes="(min-width: 900px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="photo-zoom object-cover"
        />
        <HoverArrow />
      </div>

      <div className="eyebrow mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
        <span className="text-rust">{a.kind.toUpperCase()}</span>
        <span className="text-slate">{a.read} MIN READ</span>
      </div>
      <h3 className="mt-3 font-display text-[clamp(22px,1.9vw,26px)] leading-[1.2] font-bold wdth-104 transition-colors group-hover:text-rust">
        {a.title}
      </h3>
      <p className="mt-3 mb-6 line-clamp-3 text-base leading-relaxed text-slate">{a.summary}</p>

      <div className="eyebrow mt-auto border-t border-mist pt-4 text-[11px] text-slate">{formatDate(a.date)}</div>
      <HoverFrame />
    </Link>
  );
}

export function ArticleGrid() {
  const [kind, setKind] = useState<string>(ALL);
  const all = kind === ALL;

  // "All" leads with the latest article; a filtered view shows every match
  // (the latest included) in the grid.
  const shown = all ? articles.filter((a) => a !== leadArticle) : articles.filter((a) => a.kind === kind);

  return (
    <section data-bg="paper" className="relative mx-auto max-w-[1320px] px-5 pt-[120px] pb-[130px] desk:px-10">
      <SectionRule
        index="01"
        label="ARTICLES"
        aside={<PlaceholderFlag>DUMMY ARTICLES · REPLACE BEFORE LAUNCH</PlaceholderFlag>}
      />

      {/* One swipeable row on phones; wraps on wider screens. */}
      <div
        className="-mx-5 mt-12 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        role="group"
        aria-label="Filter articles by type"
      >
        {[ALL, ...kinds].map((name) => {
          const on = name === kind;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={on}
              aria-controls="article-list"
              onClick={() => setKind(name)}
              className={`shrink-0 cursor-pointer border px-4 py-2.5 font-sans text-[15px] font-semibold whitespace-nowrap transition-colors ${
                on ? "border-ink bg-ink text-paper" : "border-rule bg-white text-ink hover:border-ink"
              }`}
            >
              {name === ALL ? ALL : filterLabels[name as ArticleKind]}
            </button>
          );
        })}
      </div>

      <div id="article-list" className="mt-12">
        {all && (
          <div className="mb-20">
            <LeadCard a={leadArticle} />
          </div>
        )}
        <ul className="m-0 grid list-none grid-cols-1 gap-x-10 gap-y-16 p-0 sm:grid-cols-2 desk:grid-cols-3">
          {shown.map((a) => (
            <li key={a.slug} className="min-w-0">
              <ArticleCard a={a} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
