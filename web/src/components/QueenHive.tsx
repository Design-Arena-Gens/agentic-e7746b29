import { hiveTiers } from "@/data/catalog";

export default function QueenHive() {
  return (
    <section
      id="queen"
      className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-24 lg:px-12"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Queen & Hive
          </span>
          <h2 className="mt-2 text-3xl font-semibold text-slate-50 sm:text-4xl">
            Hierarchical command with atomic safeguards.
          </h2>
        </div>
        <p className="max-w-2xl text-sm text-slate-300">
          The Queen orchestrator owns the command bus, composes playbooks, and
          arbitrates irreversible actions. Hive workers inherit tiered
          capabilities with strict guardrails and merge queue handoffs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {hiveTiers.map((tier) => (
          <article
            key={tier.tier}
            className="glass-panel relative flex h-full flex-col gap-6 rounded-3xl p-6"
          >
            <div className="absolute inset-x-0 -top-10 h-24 rounded-full bg-white/10 blur-2xl" />
            <header className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-[0.35em] text-slate-400">
                {tier.defaultSession}
              </span>
              <h3 className="text-xl font-semibold text-white">{tier.label}</h3>
            </header>
            <div className="flex flex-col gap-4 text-sm text-slate-300">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-sky-300">
                  Permissions
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-200">
                  {tier.permissions.map((permission) => (
                    <li key={permission} className="flex gap-2">
                      <span className="mt-1 size-1.5 rounded-full bg-sky-400" />
                      <span>{permission}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-emerald-300">
                  Safeguards
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-200">
                  {tier.safeguards.map((guardrail) => (
                    <li key={guardrail} className="flex gap-2">
                      <span className="mt-1 size-1.5 rounded-full bg-emerald-400" />
                      <span>{guardrail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
