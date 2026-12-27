---
title: "AI & MCP integration"
summary: "Connect coding agents to Hertz knowledge through Model Context Protocol."
status: "Planned"
section: "Tooling"
---

# AI & MCP integration

This page is the integration guide for AI coding agents that need accurate Hertz documentation. A hosted MCP service is **not deployed yet**. Do not add a guessed endpoint to an AI client configuration.

## Intended MCP service

The proposed read-only MCP service will expose official, versioned Hertz information:

- `search_hertz_docs` — search documentation and accepted specification pages.
- `get_hertz_doc` — retrieve a complete documentation page.
- `get_hertz_api_reference` — retrieve a module or symbol reference.
- `get_hertz_language_status` — identify implemented, experimental, proposed, and unsupported features.
- `get_hertz_examples` — retrieve examples with source and verification status.
- `get_hertz_cli_reference` — retrieve verified CLI command information.
- `get_hertz_releases` — retrieve release and asset metadata.
- `get_hertz_repositories` — retrieve the official organization repository list.

## Why expose status metadata?

AI tools must distinguish implemented behavior from proposals and roadmap items. Every response should include the source URL, language/tool version when relevant, and maturity status. Expected output must never be confused with output observed from a compiler.

## Generic client configuration (future)

After a service is deployed and its URL verified, a compatible MCP client will be configured using the documented Streamable HTTP endpoint. The exact endpoint, transport, authentication, and client configuration will be published here only after deployment and integration testing.

## Security model

The public service should be read-only, rate-limited, and restricted to public documentation. It must not expose repository write actions, filesystem access, secrets, or arbitrary code execution. The playground execution service, if deployed, must be separately isolated.

Until then, use the public [Hertz GitHub organization](https://github.com/hertz-language), repository Markdown documents, and this documentation portal directly.
