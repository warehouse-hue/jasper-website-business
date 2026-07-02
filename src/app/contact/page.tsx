export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
      <section className="max-w-3xl space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100">Contact</p>
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          Start with a simple enquiry and I&apos;ll come back with the next step.
        </h1>
        <p className="text-lg leading-8 text-white">
          Share what your business does, what the site should help with, and any timing details.
        </p>
      </section>

      <section className="mt-12 grid gap-8 rounded-[2rem] bg-gradient-to-br from-stone-950 via-stone-900 to-amber-500 px-6 py-10 text-white shadow-2xl shadow-stone-950/30 lg:grid-cols-[1fr_0.95fr] lg:px-10">
        <div>
          <h2 className="font-serif text-3xl font-semibold">What to send</h2>
          <ul className="mt-4 space-y-3 text-white">
            <li>What your business does</li>
            <li>What the website needs to achieve</li>
            <li>Any examples or preferences you already have</li>
          </ul>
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
              rows={5}
              placeholder="Tell me a bit about the business and what you need from the site."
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
      </section>
    </main>
  );
}
