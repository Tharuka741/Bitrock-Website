"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "@/components/ui/ButtonLink";

const field =
  "border border-rule bg-white p-3.5 font-sans text-[17px] tracking-normal text-ink outline-none focus:border-ink";
const label = "eyebrow flex flex-col gap-1.5 text-slate";

function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute -top-[30%] -left-[10%] aspect-square w-[60%] rounded-full bg-[radial-gradient(closest-side,#FFC062,rgba(255,192,98,0))] blur-[30px] [animation:blob_22s_ease-in-out_infinite_alternate]" />
      <div className="absolute -right-[15%] -bottom-[40%] aspect-square w-[70%] rounded-full bg-[radial-gradient(closest-side,#B25E14,rgba(178,94,20,0))] opacity-85 blur-[40px] [animation:blob_28s_ease-in-out_-8s_infinite_alternate-reverse]" />
      <div className="absolute top-[20%] left-[35%] aspect-square w-[34%] rounded-full bg-[radial-gradient(closest-side,#FDEEDF,rgba(253,238,223,0))] opacity-45 blur-[30px] [animation:blob_18s_ease-in-out_-4s_infinite_alternate]" />
      <div className="absolute -top-[25%] -right-[8%] size-[900px] animate-spin-slow">
        <svg viewBox="0 0 1200 1200" width="100%" height="100%" fill="none" stroke="#1F1E1C" strokeOpacity="0.13" strokeWidth="1.4">
          {Array.from({ length: 14 }, (_, i) => (
            <ellipse key={i} cx="600" cy="600" rx={80 + i * 52} ry={50 + i * 36} transform={`rotate(${i * 7} 600 600)`} />
          ))}
        </svg>
      </div>
      <svg className="absolute inset-0 size-full opacity-[0.22] mix-blend-multiply">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(31,30,28,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(31,30,28,0.06)_1px,transparent_1px)] bg-size-[72px_72px]" />
    </div>
  );
}

/** `index` is the section number shown in the eyebrow, which differs per page. */
export function Contact({ index = "08" }: { index?: string }) {
  const [sent, setSent] = useState(false);

  // UI only for now: no data leaves the browser. Wire this to a Server
  // Action or form service when the backend is decided.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#F5892B_0%,#EE7A14_100%)] py-[130px] text-ink"
    >
      <Backdrop />
      <div className="relative mx-auto flex max-w-[1320px] flex-col items-start gap-16 px-5 desk:flex-row desk:px-10">
        <div className="min-w-0 desk:flex-[1_1_0]">
          <div className="eyebrow">{index} — REQUEST A PROPOSAL</div>
          <h2 className="mt-6 font-display text-[clamp(44px,6vw,92px)] leading-[0.95] font-extrabold tracking-[-0.015em] uppercase wdth-118">
            Let&apos;s plan your next move.
          </h2>
          <p className="mt-6 max-w-[500px] text-xl leading-normal">
            Tell us the decision in front of you. We&apos;ll come back with a proposed scope, approach and timeline.
          </p>
        </div>

        <div className="w-full min-w-0 bg-paper p-9 shadow-[0_30px_60px_-30px_rgba(31,30,28,0.45)] desk:flex-[1_1_0]">
          {sent ? (
            <div role="status" className="flex min-h-[360px] flex-col justify-center gap-4">
              <div className="eyebrow text-rust">REQUEST RECEIVED</div>
              <p className="font-display text-[32px] leading-[1.1] font-extrabold uppercase wdth-112">
                Thank you. We&apos;ll be in touch.
              </p>
              <p className="text-slate">We usually reply within two working days with a proposed scope.</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-2 cursor-pointer self-start border-b-2 border-orange bg-transparent p-0 pb-0.5 font-bold text-rust"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} aria-label="Request a proposal" className="flex flex-col gap-[18px]">
              <label className={label}>
                THE DECISION IN FRONT OF YOU
                <textarea
                  name="decision"
                  rows={3}
                  required
                  placeholder="e.g. Should we open a second outlet in Kandy?"
                  className={`${field} resize-y`}
                />
              </label>
              <div className="grid grid-cols-1 gap-3.5 desk:grid-cols-2">
                <label className={label}>
                  NAME
                  <input type="text" name="name" autoComplete="name" required className={field} />
                </label>
                <label className={label}>
                  WORK EMAIL
                  <input type="email" name="email" autoComplete="email" required className={field} />
                </label>
              </div>
              <button
                type="submit"
                className="flex cursor-pointer justify-between border-0 bg-ink px-6 py-[18px] font-sans text-base font-bold text-paper transition-colors hover:bg-ink-3"
              >
                Send request <Arrow />
              </button>
              <div className="text-sm text-slate">Confidential by default. Your data and plans stay with us.</div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
