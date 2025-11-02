## Agents Main · Queen & Hive Orchestration

Agents Main is a Claude-native multi-agent operating system that ships with a modular plugin marketplace, hierarchical Queen & Hive orchestration, and enterprise-grade guardrails.

### Capabilities

- 63 Claude-ready plugin bundles spanning 9 specialist families
- 85 deployable agent personas, 47 knowledge skill packs, 44 development toolchains, and 15 workflow orchestrators
- Tiered Queen & Hive governance with atomic merge queues, notarised actions, and runtime policy injection
- Visual command flow, curated playbooks, and quick filters to compose the exact swarm you need

### Local development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to interact with the interface. The project lives in the `/src` directory and uses the Next.js App Router with Tailwind CSS for styling.

### Quality gates

```bash
npm run lint   # TypeScript + ESLint
npm run build  # Production build parity with Vercel
```

### Deployment

Once verified locally, deploy straight to Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-e7746b29
```

After the deployment finishes, confirm availability with:

```bash
curl https://agentic-e7746b29.vercel.app
```

### Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS with glassmorphism utility helpers
- Deterministic data modules describing the plugin marketplace and orchestration tiers
