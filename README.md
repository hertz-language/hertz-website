# Hertz Website

Official developer portal for the [Hertz programming language](https://github.com/hertz-language/hertz).

## Stack

- Astro 5 + TypeScript
- Astro content collection for Markdown documentation
- GitHub REST API for public contributors, releases, and issues
- Static output suitable for GitHub Pages

## Development

```sh
pnpm install
pnpm dev
```

## Validation and build

```sh
pnpm check
pnpm build
pnpm preview
```

## Routes

- `/` — project home and contributor preview
- `/docs/` — documentation portal
- `/playground/` — editable syntax preview (execution unavailable until a compiler service exists)
- `/downloads/` — verified GitHub release assets
- `/contributors/` — contributor directory
- `/issues/` — latest issues across official repositories
- `/architecture/`, `/migration/`, `/status/`
- `/api/docs.json`, `/api/status.json`, `/api/health.json` — machine-readable metadata in static deployment output

## GitHub data

The site reads public data from `hertz-language`. Optionally set `GITHUB_TOKEN` in the build environment to raise API rate limits. It is server/build-time only and must never use a `PUBLIC_` prefix.

## MCP

See [MCP.md](./MCP.md). Public JSON metadata is generated as part of the static site. A hosted Streamable HTTP MCP service is a separate deployment and is not claimed to be live.

## Current language limitations

The core v0.0.3 README states that the Rust workspace is a scaffold and the CLI is status-only. A production parser, type checker, native backend, and runtime are not implemented. The playground deliberately does not fake code execution.
