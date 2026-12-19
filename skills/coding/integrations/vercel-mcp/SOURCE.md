# Source and verification

This skill is original USEAI usage guidance for Vercel's official hosted MCP service. It links to Vercel-owned documentation and repositories; it does not copy, bundle, install, or modify Vercel server code, plugin files, skills, prompts, or assets. Vercel's upstream material remains under its own terms.

Checked on 2026-12-19 using official Vercel sources only. No MCP connection, OAuth grant, installation, configuration, or Vercel API call was performed. Tool names are taken from the documented catalog, which explicitly says availability and parameters depend on the connection, client, grant, and team or project scope; it was not a live `tools/list` capture.

## Official documentation

- [Use Vercel](https://vercel.com/docs/agent-resources/vercel-mcp/), last updated 2026-12-16: official server name and hosted URL, Streamable HTTP and OAuth, all-plans availability and AI Product Terms, supported-client and consent requirements, enterprise managed authentication, security guidance, and links to the tools reference and read-only recipe.
- [Tools](https://vercel.com/docs/agent-resources/vercel-mcp/tools/), last updated 2026-12-01: audited catalog and availability caveats, connection-dependent schemas, recommended read-first tools, unavailable actions, MCP-versus-CLI authentication boundary, and catalog groups.
- [Deployments](https://vercel.com/docs/agent-resources/vercel-mcp/tools/deployments) and [Projects](https://vercel.com/docs/agent-resources/vercel-mcp/tools/projects), last updated 2026-10-14: exact deployment/project tool names and parameters, root-only and card-related tools, project protection hazards, provisional deletion link, inline deployment restrictions, and asynchronous deployment guidance.
- [Observability](https://vercel.com/docs/agent-resources/vercel-mcp/tools/observability), [Teams and Users](https://vercel.com/docs/agent-resources/vercel-mcp/tools/teams), and [Documentation, CLI, and Feedback](https://vercel.com/docs/agent-resources/vercel-mcp/tools/documentation), last updated 2026-10-14 and 2026-10-20: runtime tools and limits, team reads, docs search, CLI-only connection, feedback behavior, and deprecated `userId` parameter.
- [Web Analytics](https://vercel.com/docs/agent-resources/vercel-mcp/tools/web-analytics), last updated 2026-12-16: analytics tool names, project prerequisite, and plan usage from enablement.
- [Billing and Purchases](https://vercel.com/docs/agent-resources/vercel-mcp/tools/billing), last updated 2026-11-20: current domain-only quote and purchase workflow, five-minute signed quote and idempotency key, `autoRenew` default, price confirmation, billing reads, and the statement that MCP does not quote or purchase credits, subscriptions, or add-ons.
- [`vercel mcp` CLI reference](https://vercel.com/docs/cli/mcp), last updated 2026-12-16: shared and project-specific URLs, client-only configuration scope, and the fact that the command does not deploy a server.
- [Manage Vercel projects with a software factory](https://vercel.com/kb/guide/software-factory-vercel-mcp), published 2026-09-03 and last updated 2026-10-10: Vercel Connect app-scoped credentials, eight-tool read allowlist, server-side argument pinning, approvals, public-repository log warning, and MCP/CLI troubleshooting. Its older allowlist example names other `buy_*` tools; the newer billing reference above is authoritative for the documented purchase surface and the skill tells the agent to use the live schema.

## Official vendor skills

- [Vercel Plugin for AI Coding Agents](https://vercel.com/docs/agent-resources/vercel-plugin/), last updated 2026-11-08: scope, available skills, specialist agents, slash commands, and separate Next.js guidance.
- [`vercel/vercel-plugin` commit `42bd25624984d83ad52a6d8d085dc2dd41a06d03`](https://github.com/vercel/vercel-plugin/commit/42bd25624984d83ad52a6d8d085dc2dd41a06d03), authored 2026-12-18: reviewed repository tip. Its README, table, and skill files give different skill counts from the documentation page, so the skill avoids a fixed total. The plugin is upstream material and is not installed, copied, synced, or bundled here.

Vercel documentation pages carry explicit update dates rather than documentation commit SHAs. This review did not locate a public release or commit identifier for the hosted Vercel MCP server itself; the dates above pin the documentation state consulted, while the plugin repository is pinned by commit.

## Guidance provenance

The route table, read-first sequence, team/project binding, approval and redaction rules, cost cautions, and recovery checklist are USEAI's original operational synthesis of the cited sources. The official Vercel Plugin and its skills are separate upstream guidance, linked only for discovery. No upstream prose or third-party asset is redistributed in this folder. Official documentation remains authoritative as the server, clients, catalog, permissions, and plan limits change.
