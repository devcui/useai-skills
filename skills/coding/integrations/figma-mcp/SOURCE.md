# Source and verification

This is original USEAI usage guidance for Figma's official MCP server. It does not copy, bundle, modify, or replace Figma's server, skills, prompts, code, client plugins, or assets. The links below are evidence for the connection facts, documented tool names, limits, and hazards; Figma's live documentation and the connected tool schema remain authoritative.

Checked on 2026-12-19 using official vendor documentation and repositories only. No server was installed or connected, no credentials were used, and no API or MCP tool was invoked.

## Official documentation

- [Figma MCP Server introduction](https://developers.figma.com/docs/figma-mcp-server/): official product scope, remote endpoint, desktop requirements, recommended surface, Figma for Government note, available capability families, and the Full-seat requirement for writing outside drafts.
- [Set up the remote server](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/): catalog-listed client requirement, HTTP endpoint, browser sign-in and consent, and client setup.
- [Set up the desktop server](https://developers.figma.com/docs/figma-mcp-server/local-server-installation/): desktop app and Dev Mode requirement, local endpoint, eligible plans and seats, and the narrower Figma for Government tool list, missing skills, and FedRAMP scope.
- [Tools and prompts](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/): read/write classification, exact tool names, remote-only marking, design-context and Code Connect behavior, temporary assets, generative-plugin/shader prerequisites, and output caveats.
- [Rate limits and access](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/): plan/seat quota table, exempt tools, AI-credit-consuming actions, and account/permission diagnosis.
- [Write to canvas](https://developers.figma.com/docs/figma-mcp-server/write-to-canvas/): eligible plans, edit access, Plugin API behavior, backup advice, output limits, account-uploaded fonts, and manual review warning.
- [Code to canvas](https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/): Starter-and-above access, supported clients, live browser capture, edit requirement for existing files, and the difference between flat captured layers and native canvas authoring.
- [Generative plugins and shaders](https://developers.figma.com/docs/figma-mcp-server/generative-plugins-and-shaders/): ownership, starter/update behavior, skill prerequisites for writes, and generated-resource controls.
- [Figma skills for MCP](https://help.figma.com/hc/en-us/articles/39166810751895-Figma-skills-for-MCP): official skill names, requirements, availability through plugins or download, and example skills. [Using skills with the MCP server](https://help.figma.com/hc/en-us/articles/39287396773399-Use-skills-with-the-Figma-MCP-server) separately describes tools versus reusable instructions.

## Repository pins

- Official [`figma/mcp-server-guide`](https://github.com/figma/mcp-server-guide) main was pinned at commit [`e72fb1f3551281c6e044c1fc6fcdb7e70317ff1e`](https://github.com/figma/mcp-server-guide/commit/e72fb1f3551281c6e044c1fc6fcdb7e70317ff1e), dated 2026-12-17. Its [`plugin.json`](https://github.com/figma/mcp-server-guide/blob/e72fb1f3551281c6e044c1fc6fcdb7e70317ff1e/plugin.json) declares author Figma, homepage and repository for that organization, and version `2.2.272`.
- The pinned [README](https://github.com/figma/mcp-server-guide/blob/e72fb1f3551281c6e044c1fc6fcdb7e70317ff1e/README.md) describes the beta status, the possibility of eventual usage-based pricing, the official skill locations, and two standalone workflow skills: `workflow-skills/video-interaction-mapper` and `workflow-skills/generate-project-plan`.
- At the same commit, [`skills/figma-shaders/SKILL.md`](https://github.com/figma/mcp-server-guide/blob/e72fb1f3551281c6e044c1fc6fcdb7e70317ff1e/skills/figma-shaders/SKILL.md) and [`skills/figma-generative-plugins/SKILL.md`](https://github.com/figma/mcp-server-guide/blob/e72fb1f3551281c6e044c1fc6fcdb7e70317ff1e/skills/figma-generative-plugins/SKILL.md) establish the additional skill names and write prerequisites. Their wording and workflow files are not reproduced here.

## Known conflict and boundary

The current developer rate-limit table gives monthly allowances for View and Collab seats and daily allowances for Full and Dev seats. The pinned README instead states a different small monthly allowance and says Dev/Full limits follow the REST API tier. Both are official Figma sources. Because they disagree and quotas may change, the skill deliberately avoids hardcoded quota numbers and directs the agent to the current table and live error guidance. Only the plan, seat, client, and access boundaries that agree across the reviewed documentation are presented as rules.

The local repository is a guide, client configuration bundle, and skill collection; it is not evidence that Figma has published the hosted server's source code. No unlisted endpoint, private API, or third-party MCP directory was used as authority, and no runtime exposure is claimed.
