---
title: "AI & MCP integration"
summary: "Use authoritative, versioned Hertz documentation with coding agents."
status: "Planned"
section: "Tooling"
---

# AI & MCP integration

This page describes the intended AI integration policy. A hosted Hertz documentation MCP service is not currently deployed. Do not configure an invented MCP endpoint.

## Authoritative information

AI coding agents should use the core repository, versioned documentation and release notes:
- Hertz v0.0.5 release: https://github.com/hertz-language/hertz/releases/tag/v0.0.5
- Core source: https://github.com/hertz-language/hertz
- Syntax profile: https://github.com/hertz-language/hertz/blob/main/docs/40-hertz-syntax-profile.md
- Type system: https://github.com/hertz-language/hertz/blob/main/docs/03-type-system.md
- Compatibility matrix: https://github.com/hertz-language/hertz/blob/main/docs/COMPATIBILITY-MATRIX.md

Responses must distinguish implemented, experimental, planned and proposal features. Parser acceptance must not be described as proof of static or native execution support.

## Proposed MCP service

A future read-only service may expose document search, versioned page retrieval, language status, verified examples, CLI reference, releases and repository metadata. The exact endpoint, transport, authentication and client setup will be published only after deployment and testing.

## Security

A public documentation service should be read-only, rate-limited and limited to public material. It must not expose repository write operations, secrets, filesystem access or arbitrary code execution. Any future playground execution service must be separately isolated.
