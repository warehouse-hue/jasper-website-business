import Link from "next/link";

const services = [
  {
    title: "Website strategy",
    description:
      "A clear structure for the page so visitors understand what you do, who it is for, and why it matters.",
  },
  {
    title: "Visual design",
    description:
      "A polished layout with typography, spacing, and color choices that help the business feel credible.",
  },
  {
    title: "Build and handoff",
    description:
      "A responsive Next.js build ready for launch, with the core content and calls to action in place.",
  },
];

export default function ServicesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
      <section className="max-w-3xl space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100">Services</p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          Websites that make a business feel clear, capable, and ready to hire.
        </h1>
        <p className="text-lg leading-8 text-white">
          The service is shaped around the essentials: strong messaging, a professional look, and a
          layout that supports enquiries instead of distracting from them.
        </p>
      </section>

      <section className="mt-12 grid gap-5 lg:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-7 shadow-[0_20px_60px_rgba(19,14,10,0.08)] backdrop-blur">
            <h2 className="font-serif text-2xl font-semibold text-white">{service.title}</h2>
            <p className="mt-3 text-base leading-7 text-white">{service.description}</p>
          </article>
        ))}
      </section>

      <section className="mt-12 rounded-[2rem] bg-stone-950 px-6 py-8 text-white shadow-[0_20px_60px_rgba(19,14,10,0.18)] sm:px-8">
        <h2 className="font-serif text-3xl font-semibold">What the process usually covers</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {[
            "A short discovery call to define the offer and audience.",
            "A layout and content direction that fits the business.",
            "A responsive build that is ready to launch.",
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">
              {item}
            </div>
          ))}
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/contact" className="rounded-full bg-amber-300 px-6 py-3.5 text-sm font-semibold text-stone-950 transition hover:bg-amber-200">
          Start a project
        </Link>
        <Link href="/" className="rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-900 transition hover:bg-stone-50">
          Back home
        </Link>
      </div>
    </main>
  );
}
