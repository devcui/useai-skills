# Source and verification

This is original USEAI usage guidance for Adobe's official React Aria documentation MCP server. It does not copy, bundle, modify, or replace the server, its documentation pages, or React Aria source code. Adobe's live documentation and the connected tool schemas remain authoritative.

Checked on 2026-12-23 from the npm registry, official GitHub repository, and a local install of the published package.

## Official sources

- npm registry entry [`@react-aria/mcp@1.2.1`](https://www.npmjs.com/package/@react-aria/mcp): `latest` at check time, package `gitHead` `0a2a7e68e4d896b3ac46c3647fe48fac9ea3ae2e`, Apache-2.0 license, Node.js engine `>=18`, executable `dist/react-aria/src/index.js`, and dependency on `@modelcontextprotocol/sdk`.
- [Pinned upstream README](https://github.com/adobe/react-spectrum/blob/0a2a7e68e4d896b3ac46c3647fe48fac9ea3ae2e/packages/dev/mcp/react-aria/README.md): `npx @react-aria/mcp@latest` quick start, the generic MCP client configuration, client-specific examples, the three documented tools and argument shapes, the `DOCS_CDN_BASE` local-docs override, and the Adobe privacy-policy link.
- [Pinned Working with AI page](https://github.com/adobe/react-spectrum/blob/0a2a7e68e4d896b3ac46c3647fe48fac9ea3ae2e/packages/dev/s2-docs/pages/react-aria/ai.mdx): official MCP client setup, the official React Aria Agent Skill installation route (`npx skills add https://react-aria.adobe.com`), standalone Markdown pages, and `llms.txt`.
- [React Aria docs `llms.txt`](https://react-aria.adobe.com/llms.txt): page display titles and document paths used by the server's page resolver.

## Local verification

The published package was installed locally on 2026-12-23. A stdio MCP smoke test completed the `initialize` handshake with protocol version `2025-06-18` and server identity `react-aria-docs-server` version `1.2.1`. `tools/list` returned `list_react_aria_pages`, `get_react_aria_page_info`, and `get_react_aria_page`, all with `readOnlyHint: true` and `openWorldHint: true`. A live `list_react_aria_pages` call returned 216 pages with descriptions, and successful calls were made for the `Button` page's info and a section.

The installed package source and a live check show that `list_react_aria_pages` returns display titles, while the resolver looks up `react-aria/` plus the `llms.txt` relative path without `.md`. Plain titles failed for many listed pages, including hooks (`useButton`); path-style keys such as `react-aria/Button/useButton`, `react-aria/ai`, and `react-aria/blog/building-a-button-part-1` succeeded. The page index and parsed page info (description and section headings) are cached for the process lifetime; full page Markdown is fetched on every `get_react_aria_page` call. Fetches use a 15-second timeout, and section lookup is exact first then case-insensitive. A failed index fetch is not marked loaded, so the next call retries it; a successful zero-match parse is cached as empty until restart. These observations drive the page-key and caching guidance in `SKILL.md`.

No server source, vendored packages, or documentation content is included in this repository. The local installation and smoke test used only public documentation reads and no account credentials.
