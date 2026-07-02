import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="space-y-6 border-l border-white/10 pl-6 sm:pl-8">
          <p className="text-xs font-semibold uppercase tracking-[0.42em] text-amber-100/80">About</p>
          <h1 className="font-serif text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[5.5rem] leading-[0.95]">
            A studio approach for brands that want to look unmistakably premium.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-white sm:text-xl">
            The work is kept sharp and intentional: understand the business, define the tone, and build
            a site that feels more like a magazine spread than a template.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link href="/services" className="rounded-full bg-amber-300 px-6 py-3.5 text-sm font-semibold text-stone-950 transition hover:bg-amber-200">
              View services
            </Link>
            <Link href="/contact" className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
              Contact me
            </Link>
          </div>
        </div>

        <aside className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(18,16,13,0.22)] backdrop-blur sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,214,140,0.12),transparent_28%),linear-gradient(145deg,rgba(255,255,255,0.05),rgba(0,0,0,0.15))]" />
          <div className="relative space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-amber-100/70">Studio profile</p>
                <p className="mt-2 font-serif text-3xl text-white">JB Studios</p>
              </div>
              <div className="rounded-full bg-amber-300/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100">
                Luxury
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-stone-950 p-5 text-white">
                <p className="text-sm text-white">Focus</p>
                <p className="mt-3 font-serif text-2xl leading-tight">
                  Calm, premium websites with a strong first impression.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-amber-300 p-5 text-stone-950">
                <p className="text-sm text-stone-950/70">Method</p>
                <p className="mt-3 font-serif text-2xl leading-tight">
                  Editorial structure, warmth, and clear commercial intent.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.34em] text-amber-100/70">Design note</p>
              <p className="mt-3 font-serif text-3xl leading-tight text-white">
                Luxury is restraint, detail, and a little tension in the layout.
              </p>
            </div>
          </div>
        </aside>
      </section>

      <section className="mt-14 grid gap-5 lg:grid-cols-2">
        <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-7 shadow-[0_20px_60px_rgba(19,14,10,0.08)] backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100/70">What I focus on</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-white">Clean structure, premium tone, and a stronger brand presence.</h2>
          <p className="mt-3 text-base leading-7 text-white">
            Clean design, helpful content structure, and a website experience that feels calm,
            intentional, and expensive rather than overcomplicated.
          </p>
        </div>
        <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-7 shadow-[0_20px_60px_rgba(19,14,10,0.08)] backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100/70">How I work</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-white">Tight communication, sharp edits, and no excess.</h2>
          <p className="mt-3 text-base leading-7 text-white">
            Clear communication, a tidy process, and no unnecessary extras. The goal is a site that is
            easy to understand and memorable to look at.
          </p>
        </div>
      </section>

      <section className="mt-14 rounded-[2rem] border border-white/10 bg-stone-950 px-6 py-8 text-white shadow-[0_20px_60px_rgba(19,14,10,0.18)] sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-100/70">Positioning</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold">Made for businesses that need a site with a more expensive feel.</h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-white">
            The aesthetic is dark, warm, and deliberate, with enough contrast and character to feel
            like a real studio rather than a generic web shop.
          </p>
        </div>
      </section>
    </main>
  );
}
