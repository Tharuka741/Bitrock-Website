import Image from "next/image";
import Link from "next/link";
import { articles } from "@/content/insights";
import { PlaceholderFlag, SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow, ButtonLink } from "@/components/ui/ButtonLink";

// The three latest articles.
const latest = articles.slice(0, 3);

export function Insights() {
  return (
    <section id="insights" data-bg="paper" className="mx-auto max-w-[1320px] px-5 pt-[130px] pb-[120px] desk:px-10">
      <SectionRule index="07" label="INSIGHTS" aside={<PlaceholderFlag>PLACEHOLDER ARTICLES</PlaceholderFlag>} />
      <div className="my-12 flex flex-col items-start justify-between gap-8 desk:flex-row desk:items-end">
        <SectionHeading>
          Notes from
          <br />
          the field.
        </SectionHeading>
        <ButtonLink href="/insights" variant="underline">
          All insights <Arrow />
        </ButtonLink>
      </div>

      <div className="grid grid-cols-1 gap-8 desk:grid-cols-3">
        {latest.map((a) => (
          <Link
            key={a.slug}
            href={`/insights/${a.slug}`}
            className="group flex flex-col gap-4 text-ink no-underline hover:text-ink"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist">
              <Image
                src={a.image}
                alt=""
                fill
                sizes="(min-width: 900px) 33vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="eyebrow flex gap-4 text-slate">
              <span className="text-rust">{a.kind.toUpperCase()}</span>
              <span>{a.read} MIN</span>
            </div>
            <h3 className="font-display text-2xl leading-[1.2] font-bold wdth-104">{a.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
