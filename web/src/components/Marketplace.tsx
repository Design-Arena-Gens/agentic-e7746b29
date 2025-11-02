"use client";

import { useMemo, useState } from "react";
import type { AssetType, CatalogItem, Tier } from "@/data/catalog";
import { catalog } from "@/data/catalog";

const typeFilterMap: Record<
  AssetType | "all",
  { label: string; description: string }
> = {
  all: { label: "All plugins", description: "Browse everything" },
  agent: { label: "Agents", description: "Autonomous Claude experts" },
  skill: { label: "Skill packs", description: "Domain knowledge add-ons" },
  tool: { label: "Toolchains", description: "Execution utilities" },
  workflow: { label: "Workflows", description: "Sequenced orchestrators" },
  bundle: { label: "Bundles", description: "Full stack deployments" },
};

const tierFilters: { tier: Tier | "all"; label: string }[] = [
  { tier: "all", label: "Any tier" },
  { tier: 1, label: "Tier 1 · Sandboxed" },
  { tier: 2, label: "Tier 2 · Guided" },
  { tier: 3, label: "Tier 3 · Sovereign" },
];

function PluginCard({ item }: { item: CatalogItem }) {
  return (
    <article className="glass-panel flex h-full flex-col justify-between rounded-3xl border-white/5 p-6 transition duration-200 hover:border-sky-400/40 hover:shadow-sky-500/20">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
          <span>{item.family}</span>
          <span className="rounded-full border border-white/10 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.25em]">
            Tier {item.tier}
          </span>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-50">{item.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {item.summary}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-300">
            {typeFilterMap[item.primaryType].label}
          </span>
          <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            {item.automationLevel === "autonomous"
              ? "Autonomous"
              : item.automationLevel === "co-pilot"
                ? "Queen aligned co-pilot"
                : "Supervised flow"}
          </span>
          {item.badge ? (
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-slate-200/90">
              {item.badge}
            </span>
          ) : null}
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-4">
        <dl className="grid grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
            <dt className="uppercase tracking-[0.2em] text-slate-400">Agents</dt>
            <dd className="mt-1 text-base font-semibold text-white">
              {item.assets.agents}
            </dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
            <dt className="uppercase tracking-[0.2em] text-slate-400">Skills</dt>
            <dd className="mt-1 text-base font-semibold text-white">
              {item.assets.skills}
            </dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
            <dt className="uppercase tracking-[0.2em] text-slate-400">Tools</dt>
            <dd className="mt-1 text-base font-semibold text-white">
              {item.assets.tools}
            </dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
            <dt className="uppercase tracking-[0.2em] text-slate-400">
              Workflows
            </dt>
            <dd className="mt-1 text-base font-semibold text-white">
              {item.assets.workflows}
            </dd>
          </div>
        </dl>
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300">
          <div>
            <p className="font-semibold uppercase tracking-[0.3em] text-slate-400">
              Install runway
            </p>
            <p className="text-sm font-medium text-white">
              {item.installMinutes} minutes setup
            </p>
          </div>
          <div>
            <p className="font-semibold uppercase tracking-[0.3em] text-slate-400">
              Token profile
            </p>
            <p className="text-sm font-medium text-white">{item.baselineTokens}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {item.bestFor.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Marketplace() {
  const [activeType, setActiveType] = useState<AssetType | "all">("all");
  const [activeTier, setActiveTier] = useState<Tier | "all">("all");
  const [search, setSearch] = useState("");

  const families = useMemo(
    () => Array.from(new Set(catalog.map((item) => item.family))),
    []
  );
  const [selectedFamily, setSelectedFamily] = useState<string>("All families");

  const filtered = useMemo(() => {
    return catalog.filter((item) => {
      const matchesType =
        activeType === "all" ? true : item.primaryType === activeType;
      const matchesTier =
        activeTier === "all" ? true : item.tier === activeTier;
      const matchesFamily =
        selectedFamily === "All families" ? true : item.family === selectedFamily;
      const query = search.toLowerCase().trim();
      const matchesQuery = query
        ? item.name.toLowerCase().includes(query) ||
          item.summary.toLowerCase().includes(query) ||
          item.focusAreas.some((area) => area.toLowerCase().includes(query))
        : true;
      return matchesType && matchesTier && matchesFamily && matchesQuery;
    });
  }, [activeType, activeTier, search, selectedFamily]);

  return (
    <section
      id="marketplace"
      className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-24 lg:px-12"
    >
      <header className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Plugin Marketplace
        </span>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">
            Compose the exact hive you need.
          </h2>
          <p className="max-w-xl text-sm text-slate-300 md:text-right">
            Install a Claude pod, graft targeted skills, drop in battle-tested
            toolchains, or queue full end-to-end orchestrators. Everything ships
            with merge-safe automation.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto]">
        <div className="glass-panel flex items-center gap-3 rounded-3xl px-4 py-3 text-sm text-slate-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="size-5 text-slate-400"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
            placeholder="Search plugins, capabilities, or focus areas"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div className="glass-panel flex items-center gap-3 rounded-3xl px-4 py-3 text-sm text-slate-200">
          <label htmlFor="family" className="text-xs uppercase tracking-[0.3em]">
            Family
          </label>
          <select
            id="family"
            className="flex-1 bg-transparent text-sm outline-none"
            value={selectedFamily}
            onChange={(event) => setSelectedFamily(event.target.value)}
          >
            <option>All families</option>
            {families.map((family) => (
              <option key={family}>{family}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {Object.entries(typeFilterMap).map(([type, meta]) => (
            <button
              key={type}
              type="button"
              onClick={() => setActiveType(type as AssetType | "all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] transition ${
                activeType === type
                  ? "bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/25"
                  : "border border-white/15 text-slate-200 hover:border-sky-400/50"
              }`}
            >
              {meta.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {tierFilters.map((filter) => (
            <button
              key={filter.tier}
              type="button"
              onClick={() => setActiveTier(filter.tier)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] transition ${
                activeTier === filter.tier
                  ? "bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20"
                  : "border border-white/15 text-slate-200 hover:border-emerald-400/50"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
        Showing {filtered.length} of {catalog.length} plugins
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <PluginCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
