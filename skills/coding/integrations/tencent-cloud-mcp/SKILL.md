---
name: tencent-cloud-mcp
description: "Use when a task needs Tencent CloudBase or MCP Plaza resources; covers the verified hosted CloudBase MCP connection, product-specific Plaza servers, authentication and environment scope, read-first tool routing, guarded writes, cost and rollback checks, and recovery from auth, policy, and deployment failures."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Tencent Cloud MCP

## Scope

Use this skill for Tencent CloudBase work or product MCP calls through the official listings checked on 2026-12-19. This is usage guidance, not installation, credential provisioning, or permission administration. If the tools are absent, say the server is not configured in this session and give the user the official link; do not silently install, start, or enable plugins, edit client settings, or ask for raw secrets in chat.

Keep the verified surfaces separate:

- **CloudBase MCP** is the first-party, domain-specific server from TencentCloudBase. It works across CloudBase database, authentication, functions, Cloud Run, storage, hosting, gateways, permissions, and logs against a selected CloudBase environment. It is not a general Tencent Cloud OpenAPI invoker.
- **Tencent Cloud Developer Community MCP Plaza** is an official catalog containing both product-team listings and third-party MCPs. A detail page's publisher and linked source matter; presence in the Plaza is not proof of vendor authorship or equivalent security. Hosted and local listings have different setup and credentials.
- No single first-party generic all-cloud MCP server is verified by this skill, and none should be invented. The `TencentCloudCommunity/mcp-server` repository spans many products but its account ownership was not conclusively verified; see [SOURCE.md](SOURCE.md). Do not cite it as first-party proof.

## Connection and target resolution

- CloudBase's recommended remote mode uses HTTP. The China-site endpoint is `https://tcb-api.cloud.tencent.com/mcp/v1`; the international endpoint is `https://tcb-api.tencentcloud.com/mcp/v1`. They use separate accounts, consoles, and credentials. Pick the endpoint by site, not only by apparent region: `ap-singapore` exists on both sites.
- Interactive remote OAuth opens browser login and consent and lets the user choose an environment. The session ends on logout. Static automation instead sends `X-TencentCloud-SecretId` and `X-TencentCloud-SecretKey` headers and supplies `env_id` in the query string. That key pair is long-lived until rotated or deleted; keep it in client secret configuration. A self-hosted deployment can use `TENCENTCLOUD_SECRETID`, `TENCENTCLOUD_SECRETKEY`, optional temporary `TENCENTCLOUD_SESSIONTOKEN`, and `CLOUDBASE_ENV_ID`. Setting `CLOUDBASE_MCP_CLOUD_MODE=true` disables local file/process tools for remote callers.
- Local CloudBase mode is the alternative when local file upload or template download is required. The checked README uses `npx -y @cloudbase/npm-launcher@1.3.0 @cloudbase/cloudbase-mcp@latest`; the floating `latest` should be pinned for repeatable work. Remote mode omits those local-file features, and the international site did not expose NoSQL tools in the checked version. Self-hosting is the other local/private option, not a reason to relax Cloud Mode on an exposed endpoint.
- Start CloudBase with `auth(status)`, a read-only check of login state, credential scope, and region. Account-level credentials can see multiple environments; an environment-level API key, bound authorization, or `single_env` scope sees only its bound `envId`. Missing other environments is then a scope boundary, not proof they do not exist. Use `queryEnv(action="list")` for summaries and `queryEnv(action="info", envId=...)` for detailed state and available runtime backends. Pass explicit `envId` on supported calls when the session is not already bound to the intended environment.
- The tool reference lists regions `ap-shanghai`, `ap-guangzhou`, and `ap-singapore`, and says domestic Singapore requires explicit domestic site selection when it is ambiguous. For remote CloudBase, the endpoint host chooses the site. Do not mix plans, credentials, or environment IDs from another site.

## Route tools inside CloudBase

The tagged reference contains 42 tools; the live server and configured plugins can expose fewer. Treat runtime names, action enums, and schemas as authoritative. The knowledge tool also exposes curated guidance: `searchKnowledgeBase` with `mode="docs"` for official documentation, `mode="skill"` for upstream skills, and `mode="openapi"` for API definitions.

| Goal | Start with | Guardrail |
| --- | --- | --- |
| Establish login, scope, or environment | `auth`, `queryEnv`, `queryPermissions` | Read status before choosing an environment or assuming a backend. |
| Inspect or change NoSQL data | `readNoSqlDatabaseContent`, then `writeNoSqlDatabaseContent` for insert/update/delete | New environments are documented as PostgreSQL-mode; query the environment's actual backends first. NoSQL management is not universally available. |
| Inspect or manage functions and hosting | `queryFunctions`, `queryHosting`; then matching `manage*` tools | Read the current service state before changing a function or hosting configuration. |
| Inspect or manage storage | For legacy COS-backed storage: `queryStorage`, then `manageStorage`. For PG-mode environments: `queryPgStorage` | New console environments are documented as PostgreSQL-mode; PG storage and legacy COS are independent systems. Confirm the environment's runtime backends first. `queryPgStorage` reports buckets, objects, upload/download plans, and signed URLs; it is not a `manageStorage` operation. Treat signed links as temporary credentials. |
| Inspect or release Cloud Run | `queryCloudRun`, then `manageCloudRun` | Deployment is asynchronous. Use it for logs, task state, traffic changes, and rollback. |
| Inspect schemas or API shapes | `searchKnowledgeBase(mode="openapi", apiName=...)` or the tool schema itself | `callCloudApi` is the generic escape hatch, not a curated read-only operation. |

If a tool or action is absent, report the missing capability for the current scope. Do not guess action names or silently fall back to `callCloudApi` for a write. Tools from the mixed Plaza are listing-specific; for example, CVM uses product-action names such as `DescribeInstances`, `RunInstances`, `TerminateInstances`, and `ResetInstance`, not CloudBase's tool names.

## Guard writes, cost, and recovery

- `query*` and `read*` are the starting points for triage; `manage*`, `write*`, and `callCloudApi` can change data or infrastructure. Do not delete live data to test permissions. Before a change, identify the affected environment, service or collection, current settings, and the smallest authorized operation.
- `manageEnv` can create, upgrade, or renew billable environments. Its reference requires showing the configuration summary and obtaining `confirm="yes"` before those fee-bearing actions; a model-supplied confirmation is not proof of user consent. `manageStorage` deletion expects `force=true`. `manageCloudRun` deletion is irreversible and requires confirmation. Treat confirmation arguments as protocol mechanics, not authorization granted by the agent to itself.
- Cloud Run recovery is stateful. Inspect `queryCloudRun(action="detail")`, `queryCloudRun(action="getDeployRecords")`, and `queryCloudRun(action="getManageTask")` before retrying: an active deployment can reject another one. For a bad release, use `manageCloudRun` traffic actions `set`, `promote`, or `rollback`; `rollback` stops the current canary or release and returns to the previous stable version. Read logs and status after the action and report actual state, not the initial success response. A timeout does not mean the deployment failed; reconcile before any retry.
- CloudBase has free quotas and then charges for usage. The Toolkit is open source, but that does not make cloud resources free. Available packages vary by site; discover plans with `manageEnv(action="listPackages")` when exposed. A complete plan, price, or universal request-rate matrix was not verified. The tool reference's explicit per-environment scope and confirmation rules matter more than inferred defaults.
- On authentication errors, have the user refresh OAuth, rotate the API key pair, or repair the server environment; never echo the headers in logs or summaries. On a missing permission, use `queryPermissions` for policy context and report the missing capability rather than widening access. Do not use `managePermissions` or change a security rule merely to make a failed query pass.
- `auth(action="get_temp_credentials")` returns masked credentials unless `reveal` is true; do not request plaintext. Storage URLs are sensitive during their lifetime. Do not paste secret values into chat or persist them in generated project files.

## Mixed Plaza and product hazards

The Plaza guide says Hosted mode runs on pooled free cloud resources, and each listing supplies a per-user SSE URL such as `https://mcp-api.tencent-cloud.com/sse/<your-token>` after required fields are entered. Treat that URL as a credential. Hosted availability depends on the listing; COS requests its bucket and region, for example. Local listings instead show `uvx` or `npx` commands and often require long-lived Tencent Cloud `SecretID`/`SecretKey` plus region; the current product page is authoritative, not a copied command from an older blog.

The checked CVM listing is attributed to the Tencent Cloud CVM team and exposes both read-only queries and lifecycle writes such as `RunInstances`, `TerminateInstances`, reset/reinstall actions, and security-group replacement. The official team article also describes TAT as executing commands inside instances. Read pricing first, protect existing data and security-group rules, and require explicit authorization for disruptive actions. Confirm the publisher and support status of each non-team listing. Rate limits, hosted SLA, and per-listing preview status were not published in the pages checked; label them unverified.

## Official vendor-authored skills

The first-party CloudBase release ships Agent Skills. At the checked tag the tool reference enumerates 30, including `cloud-functions`, `cloud-storage-web`, `cloudbase-wechat-integration`, `postgresql-development-cloudbase`, `minimal-web-baas-demo`, and `cloudbase-mcp`. They are upstream guidance, not bundled or installed by this folder. Use `searchKnowledgeBase(mode="skill")` to discover the live catalog, and read a skill before following it. No vendor-authored skill for the entire Plaza was verified. Do not label copied third-party listings as official skills.

## Related skills

- `error-handling-and-diagnostics` for safe failure reports, diagnostic context, and secret redaction.
- `evidence-and-troubleshooting` for verifying current vendor facts and diagnosing failed deployments from observed state.
- `async-state-and-retries` for asynchronous deploys, unknown write outcomes, polling, and retry limits.
