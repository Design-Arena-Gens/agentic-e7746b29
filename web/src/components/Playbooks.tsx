import { orchestratorPlaybooks } from "@/data/catalog";

export default function Playbooks() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-24 lg:px-12">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Orchestrator Playbooks
          </span>
          <h2 className="mt-2 text-3xl font-semibold text-slate-50 sm:text-4xl">
            High-trust workflows with deterministic guardrails.
          </h2>
        </div>
        <p className="max-w-2xl text-sm text-slate-300">
          Modular playbooks stitch together agents, skills, and tools through the
          hive command bus. Each stage emits notarised events for forensics and
          governance.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {orchestratorPlaybooks.map((playbook) => (
          <article
            key={playbook.id}
            className="glass-panel flex h-full flex-col justify-between gap-6 rounded-3xl p-6"
          >
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-semibold text-slate-50">
                {playbook.name}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                {playbook.description}
              </p>
            </div>
            <dl className="flex flex-col gap-4 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <dt className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  Latency
                </dt>
                <dd className="mt-2 font-medium text-white">{playbook.latency}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.35em] text-sky-300">
                  Safeguards
                </dt>
                <dd className="mt-3 space-y-2 text-sm text-slate-200">
                  {playbook.safeguards.map((item) => (
                    <div key={item} className="flex gap-2">
                      <span className="mt-1 size-1.5 rounded-full bg-sky-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.35em] text-emerald-300">
                  Handoffs
                </dt>
                <dd className="mt-3 space-y-2 text-sm text-slate-200">
                  {playbook.handoffs.map((item) => (
                    <div key={item} className="flex gap-2">
                      <span className="mt-1 size-1.5 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-2">
              {playbook.unlocks.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
