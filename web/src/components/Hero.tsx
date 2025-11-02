export default function Hero() {
  return (
    <section className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24 pt-28 lg:px-12">
      <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-sky-500/15 via-purple-500/10 to-transparent blur-3xl" />
      <div className="flex flex-col gap-6 text-center lg:text-left">
        <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200/70 lg:mx-0">
          Claude Multi-Agent Operating System
        </span>
        <h1 className="text-balance text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl lg:text-6xl">
          Agents Main orchestrates the{" "}
          <span className="bg-gradient-to-r from-sky-400 via-emerald-300 to-violet-400 bg-clip-text text-transparent">
            Queen & Hive
          </span>{" "}
          intelligence fabric.
        </h1>
        <p className="mx-auto max-w-3xl text-lg text-slate-300 lg:mx-0 lg:text-xl">
          Spin up specialised Claude pods, enforce tiered governance, and pipe
          workflows through atomic merge queues. Install only what you need to
          stay lean on tokens while scaling expert-grade execution.
        </p>
      </div>

      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
        <a
          href="#marketplace"
          className="inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/40 transition hover:scale-[1.01] hover:bg-sky-300 active:scale-[0.99]"
        >
          Explore plugin marketplace
        </a>
        <a
          href="#queen"
          className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/60 hover:text-white"
        >
          Review Queen protocols
        </a>
      </div>
    </section>
  );
}
