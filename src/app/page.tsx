export default function Home() {
  const services = [
    {
      title: "Strategy-first websites",
      description:
        "Clear messaging, strong positioning, and a layout built to turn visitors into enquiries.",
    },
    {
      title: "Fast, responsive builds",
      description:
        "Clean front-end implementation that feels polished on desktop, tablet, and mobile.",
    },
    {
      title: "Launch-ready copy and polish",
      description:
        "Concise page copy, calls to action, and finishing touches that make your brand feel established.",
    },
  ];

  const featuredWork = [
    {
      name: "A premium consultancy site",
      result: "Sharper positioning and a simpler path to consultation bookings.",
      tags: ["Messaging", "Lead capture", "Brand refresh"],
    },
    {
      name: "A local service business site",
      result: "A cleaner structure that helped the business explain offers in seconds.",
      tags: ["Service pages", "Mobile UX", "Local trust"],
    },
    {
      name: "A creator-focused portfolio",
      result: "A refined portfolio layout that highlights proof, personality, and process.",
      tags: ["Portfolio", "Testimonials", "CTA design"],
    },
  ];

  const process = [
    "Discovery and direction: define the offer, audience, and conversion goals.",
    "Design and messaging: shape a site that feels trustworthy and memorable.",
    "Build and launch: deliver a fast website ready for real leads.",
  ];

  return (
    <main className="relative isolate overflow-hidden text-stone-950">
      <section className="mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-7xl flex-col px-6 pb-16 pt-10 sm:px-8 lg:px-12">
        <div className="grid flex-1 items-center gap-12 py-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:py-16">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white shadow-sm backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
              Luxury websites for businesses that need a more commanding presence.
              <span className="text-white">Selected work / refined service sites</span>
            </div>

            <div className="space-y-6 border-l border-white/10 pl-6 sm:pl-8">
              <p className="text-xs font-semibold uppercase tracking-[0.42em] text-amber-100/80">
                Luxury / Editorial / Studio
              </p>
              <h1 className="max-w-3xl font-serif text-6xl font-semibold tracking-tight text-white sm:text-7xl lg:text-[6.75rem] leading-[0.92]">
                Websites built to feel cinematic, premium, and impossible to ignore.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white sm:text-xl">
                I design and build modern business websites with a richer visual language, warmer metallic
                accents, and a calmer sense of luxury that makes the brand feel elevated immediately.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-amber-300 px-6 py-3.5 text-sm font-semibold text-stone-950 shadow-lg shadow-amber-950/20 transition hover:-translate-y-0.5 hover:bg-amber-200"
              >
                Book a discovery call
              </a>
              <a
                href="/services"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
              >
                Explore services
              </a>
              <a
                href="#work"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
              >
                See selected work
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Refined", "quiet luxury with a sharp point of view"],
                ["Polished", "editorial spacing and premium rhythm"],
                ["Designed", "to make the brand feel expensive"],
              ].map(([value, label]) => (
                <div
                  key={value}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5 text-white shadow-[0_18px_40px_rgba(19,14,10,0.14)] backdrop-blur"
                >
                  <div className="text-3xl font-semibold text-white">{value}</div>
                  <p className="mt-2 text-sm leading-6 text-white">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-[linear-gradient(145deg,rgba(255,248,236,0.12),rgba(19,15,12,0.96))] shadow-[0_30px_80px_rgba(20,12,8,0.36)] ring-1 ring-white/10" />
            <div className="space-y-5 rounded-[2rem] border border-white/10 bg-stone-950/90 p-6 text-white shadow-xl shadow-stone-900/30 backdrop-blur sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm font-medium text-white">Current focus</p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-white">High-impact business websites</p>
                </div>
                <div className="rounded-full bg-amber-300/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100">
                  Available
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/5 p-5 text-white ring-1 ring-white/8">
                  <p className="text-sm text-white">Typical outcome</p>
                  <p className="mt-3 text-2xl font-semibold leading-tight text-white">
                    A site that feels tailored, premium, and unmistakably deliberate.
                  </p>
                </div>
                <div className="rounded-3xl bg-amber-300 p-5 text-stone-950">
                  <p className="text-sm text-stone-950/70">Best for</p>
                  <p className="mt-3 text-2xl font-semibold leading-tight">
                    Businesses that want a richer brand experience online.
                  </p>
                </div>
              </div>

              <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between gap-3 text-sm font-medium text-white">
                  <span>Site sections</span>
                  <span>Strategy / Design / Build</span>
                </div>
                <div className="h-2 rounded-full bg-white/10">
                  <div className="h-2 w-4/5 rounded-full bg-amber-300" />
                </div>
                <p className="text-sm leading-6 text-white">
                  Built for service pages, proof points, and strong calls to action.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5">
                  <p className="text-xs uppercase tracking-[0.34em] text-amber-100/90">Studio note</p>
                  <p className="mt-3 font-serif text-2xl leading-tight text-white">
                    Luxury is the absence of noise, with just enough tension to feel alive.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,215,140,0.14))] p-5">
                  <p className="text-sm text-white">Surface</p>
                  <p className="mt-3 text-2xl font-semibold leading-tight text-white">
                    Dark, warm, and architectural.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="services" className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100">Services</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Built around how modern clients choose a business.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-white">
            The site is structured to answer the questions buyers actually have: what you do, why you
            matter, and how quickly they can get in touch.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-7 shadow-[0_20px_60px_rgba(19,14,10,0.08)] transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08] hover:shadow-[0_24px_70px_rgba(19,14,10,0.14)]"
            >
              <div className="mb-6 h-12 w-12 rounded-2xl bg-gradient-to-br from-amber-300 to-stone-100" />
              <h3 className="font-serif text-2xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-base leading-7 text-white">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
        <div className="rounded-[2rem] border border-white/10 bg-stone-950 px-6 py-10 text-white shadow-[0_30px_80px_rgba(18,16,13,0.2)] sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100">Approach</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
                A few ways the site helps a business feel clear and credible.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-white">
              Each build is tailored to the business and the audience, not pushed through a generic
              template.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredWork.map((item) => (
              <article key={item.name} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-amber-100">Project</p>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-white">{item.name}</h3>
                <p className="mt-3 text-base leading-7 text-white">{item.result}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-sm text-white">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100">Process</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              A straightforward process that keeps projects moving.
            </h2>
          </div>

          <div className="space-y-4">
            {process.map((step, index) => (
              <div key={step} className="flex gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(19,14,10,0.08)]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-300 text-sm font-semibold text-stone-950">
                  0{index + 1}
                </div>
                <p className="pt-2 text-base leading-7 text-white">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(19,14,10,0.08)] sm:p-10 backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100">What clients get</p>
          <div className="mt-4 grid gap-5 lg:grid-cols-3">
            {[
              "A homepage that explains the offer quickly and clearly.",
              "A structure that guides visitors toward the next step.",
              "A polished presentation that helps a business feel credible.",
            ].map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-white/10 bg-stone-950 p-5 text-white">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto w-full max-w-7xl px-6 pb-24 pt-12 sm:px-8 lg:px-12">
        <div className="grid gap-8 rounded-[2rem] bg-gradient-to-br from-stone-950 via-stone-900 to-amber-500 px-6 py-10 text-white shadow-2xl shadow-stone-950/30 lg:grid-cols-[1fr_0.95fr] lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100">
              Let&apos;s build your website
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
              If you need a site that feels credible and helps bring in better enquiries, let&apos;s talk.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white">
              Share a few details about your business, and I&apos;ll come back with a clear next step.
            </p>
          </div>

          <form className="grid gap-4 rounded-[1.5rem] bg-white p-6 text-stone-950 shadow-xl shadow-black/10">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                Name
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none transition placeholder:text-stone-400 focus:border-emerald-600"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Email
                <input
                  type="email"
                  name="email"
                  placeholder="you@business.com"
                  className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none transition placeholder:text-stone-400 focus:border-emerald-600"
                />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-medium">
              Project details
              <textarea
                name="details"
                rows={4}
                placeholder="Tell me what your business does, what the site should achieve, and what you need help with."
                className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none transition placeholder:text-stone-400 focus:border-emerald-600"
              />
            </label>
            <button
              type="submit"
              className="rounded-full bg-stone-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-stone-800"
            >
              Send enquiry
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
