export default function CallToAction() {
  return (
    <section className="mx-auto mb-24 w-full max-w-5xl px-6">
      <div className="glass-panel relative overflow-hidden rounded-3xl border-white/5 px-8 py-12 text-center lg:px-16">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-500/20 via-emerald-500/10 to-transparent" />
        <h2 className="text-balance text-3xl font-semibold text-white sm:text-4xl">
          Ready to spin up a hive?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300">
          Deploy Agents Main to Vercel, drop in your Claude API credentials, and
          start composing mission-ready swarms. Governance is baked in from day
          zero.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#marketplace"
            className="inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/40 transition hover:scale-[1.01]"
          >
            Build your hive plan
          </a>
          <a
            href="https://docs.anthropic.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/60 hover:text-white"
          >
            Review Claude integration guide
          </a>
        </div>
      </div>
    </section>
  );
}
