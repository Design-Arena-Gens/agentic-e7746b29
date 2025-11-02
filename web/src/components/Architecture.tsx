const pillars = [
  {
    title: "Atomic merge queues",
    description:
      "All hive writes flow through intent queues with deterministic file locking and speculative previews before commit.",
    bullets: [
      "Fine-grained locks with Queen arbitration hooks",
      "Deterministic replay of merge batches",
      "Telemetry that feeds compliance evidence",
    ],
  },
  {
    title: "Memory fabric",
    description:
      "Context windows are backed by federated vector stores with automatic freshness scoring and tier-based visibility.",
    bullets: [
      "Tier-aware embeddings with expiry policies",
      "Queen-governed long-term canonical memory",
      "Audit snapshots for regulatory attestation",
    ],
  },
  {
    title: "Control plane",
    description:
      "Event-sourced command bus ensures reversible operations, quorum approvals, and live policy injection.",
    bullets: [
      "Claude-native policy DSL for fine-grained control",
      "Streaming observability with red flag interceptors",
      "Fail-safe recovery via time-travel checkpoints",
    ],
  },
];

export default function Architecture() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 lg:px-12">
      <header className="flex flex-col gap-4 text-center lg:text-left">
        <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
          System Architecture
        </span>
        <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">
          A reliable mesh for fast iteration without chaos.
        </h2>
        <p className="mx-auto max-w-3xl text-sm text-slate-300 lg:mx-0">
          Agents Main binds Claude pods through a dedicated control plane. Each
          action is notarised, reversible, and scoped to the right tier,
          balancing velocity with enterprise-grade safety.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr,3fr]">
        <div className="glass-panel rounded-3xl p-6">
          <h3 className="text-xl font-semibold text-slate-50">
            Queen signal flow
          </h3>
          <ol className="mt-6 space-y-5 text-sm text-slate-200">
            <li className="flex gap-3">
              <span className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xs font-semibold text-slate-100">
                01
              </span>
              <div>
                <p className="font-medium text-white">
                  Intent registered on command bus
                </p>
                <p className="text-slate-300">
                  Queen evaluates policy context, selects tier cohorts, and
                  creates immutable intent ledger entries.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xs font-semibold text-slate-100">
                02
              </span>
              <div>
                <p className="font-medium text-white">
                  Hive activation with scoped memory
                </p>
                <p className="text-slate-300">
                  Tier-specific context packs are streamed with secrecy envelopes
                  that redact beyond the assigned mission.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xs font-semibold text-slate-100">
                03
              </span>
              <div>
                <p className="font-medium text-white">
                  Atomic execution & merge queue
                </p>
                <p className="text-slate-300">
                  Workers generate artifacts, lock affected resources, and submit
                  merge bundles with diff intelligence for human or automated
                  approval.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xs font-semibold text-slate-100">
                04
              </span>
              <div>
                <p className="font-medium text-white">
                  Queen notarises & publishes
                </p>
                <p className="text-slate-300">
                  Successful merges update canonical memory, emit observability
                  metrics, and trigger downstream playbook unlocks.
                </p>
              </div>
            </li>
          </ol>
        </div>

        <div className="grid gap-6">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="glass-panel rounded-3xl border-white/5 p-6"
            >
              <h3 className="text-lg font-semibold text-slate-50">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {pillar.description}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-200">
                {pillar.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="mt-1 size-1.5 rounded-full bg-sky-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
