import { librarySnapshot } from "@/data/catalog";

const statItems = [
  {
    label: "Claude plugin packages",
    key: "plugins",
    accent: "from-sky-400 via-cyan-300 to-emerald-300",
    footnote: "",
  },
  {
    label: "Specialist AI agents",
    key: "agents",
    accent: "from-violet-400 via-fuchsia-300 to-sky-300",
    footnote: "",
  },
  {
    label: "Knowledge skill packs",
    key: "skills",
    accent: "from-emerald-400 via-teal-300 to-cyan-300",
    footnote: `+ ${librarySnapshot.tools} toolchains`,
  },
  {
    label: "Workflow orchestrators",
    key: "orchestrators",
    accent: "from-amber-300 via-orange-300 to-pink-300",
    footnote: "",
  },
] as const;

export default function Stats() {
  return (
    <section className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-6 md:grid-cols-2 xl:grid-cols-4 xl:px-12">
      {statItems.map((item) => (
        <article
          key={item.key}
          className="glass-panel group relative overflow-hidden rounded-3xl p-6 transition hover:border-sky-400/40"
        >
          <div
            className={`absolute inset-x-0 -top-12 h-28 bg-gradient-to-br ${item.accent} opacity-60 blur-3xl transition group-hover:opacity-80`}
          />
          <div className="text-4xl font-bold tracking-tight text-slate-50">
            {(librarySnapshot as Record<string, number>)[item.key]}
          </div>
          <p className="mt-3 text-sm text-slate-300">{item.label}</p>
          {item.footnote ? (
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-slate-400">
              {item.footnote}
            </p>
          ) : null}
        </article>
      ))}
    </section>
  );
}
