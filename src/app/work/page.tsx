import Link from "next/link";

const workItems = [
  {
    name: "Service business homepage",
    result: "Cleaner messaging and a better path from the hero to the enquiry section.",
  },
  {
    name: "Consultant landing page",
    result: "A more premium first impression with tighter positioning and proof points.",
  },
  {
    name: "Portfolio style layout",
    result: "A simple structure that highlights offer, process, and credibility in one place.",
  },
];

export default function WorkPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
      <section className="max-w-3xl space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100">Work</p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          Selected examples of the kind of clarity and polish the site aims to create.
        </h1>
        <p className="text-lg leading-8 text-white">
          These are not case studies with inflated claims. They are examples of the kind of structure,
          tone, and user flow that make a website feel more credible.
        </p>
      </section>

      <section className="mt-12 grid gap-5 lg:grid-cols-3">
        {workItems.map((item) => (
          <article key={item.name} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-7 shadow-[0_20px_60px_rgba(19,14,10,0.08)] backdrop-blur">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-amber-100">Project</p>
            <h2 className="font-serif text-2xl font-semibold text-white">{item.name}</h2>
            <p className="mt-3 text-base leading-7 text-white">{item.result}</p>
          </article>
        ))}
      </section>

      <section className="mt-12 rounded-[2rem] border border-stone-900/10 bg-stone-950 px-6 py-8 text-white shadow-[0_20px_60px_rgba(19,14,10,0.18)] sm:px-8">
        <h2 className="font-serif text-3xl font-semibold text-white">What makes the work effective</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-white">
          The focus is on helping visitors understand the offer quickly, trust the business, and find
          the next step without friction.
        </p>
      </section>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/contact" className="rounded-full bg-amber-300 px-6 py-3.5 text-sm font-semibold text-stone-950 transition hover:bg-amber-200">
          Talk about your project
        </Link>
        <Link href="/" className="rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-900 transition hover:bg-stone-50">
          Back home
        </Link>
      </div>
    </main>
  );
}
