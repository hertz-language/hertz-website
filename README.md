# Hertz Website

Official developer portal for the Hertz programming language. The website tracks the compiler's **v0.0.6 development milestone**; v0.0.6 is experimental and has not been released. Do not treat the development branch or roadmap as a downloadable release.

## Stack

- Astro 7 + TypeScript
- Astro content collection for Markdown documentation
- GitHub REST API for public contributors, releases and issues
- Static output suitable for GitHub Pages

## Development

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Validation and build

```sh
pnpm check
pnpm test
pnpm build
pnpm preview
```

## Routes

- / — project home and contributor preview
- /docs/ — versioned documentation portal
- /playground/ — editable syntax preview; browser execution is intentionally unavailable
- /downloads/ — published release assets and checksums only
- /contributors/ — contributor directory
- /issues/ — latest issues across official repositories
- /architecture/, /migration/, /status/, /learn/
- /api/docs.json, /api/status.json, /api/health.json — machine-readable metadata in static deployment output

## GitHub data

The site reads public data from hertz-language. Optionally set GITHUB_TOKEN in the build environment to raise API rate limits. It is server/build-time only and must never use a PUBLIC_ prefix.

## MCP

See MCP.md. Public JSON metadata is generated as part of the static site. A hosted Streamable HTTP MCP service is a separate deployment and is not claimed to be live.

## Compiler status and compatibility

Hertz is an experimental, strictly statically typed language implemented in Rust with a selected Python-style syntax profile. It is not a complete Python implementation. Parser acceptance does not imply semantic checking, native lowering, native execution, runtime service or standard-library support.

The compiler's v0.0.6 branch describes runtime and language expansion work, but is not a release candidate. Internal Rust runtime prototypes, class declaration checks and module graph inspection do not establish those APIs as executable Hertz source features. Consult the [compiler's v0.0.6 compatibility matrix](https://github.com/hertz-language/hertz/blob/v0.0.6/docs/COMPATIBILITY-MATRIX.md) for current stage-by-stage status and the [compiler release page](https://github.com/hertz-language/hertz/releases) for published artifacts.

No version, platform, installer, command or library should be described as released unless its actual GitHub release and hosted verification evidence exist.

## VS Code integration

The official VS Code extension provides .hz file association, syntax highlighting, snippets and CLI-backed status, parse, check, compile and run commands, plus a dedicated output channel. It requires the standalone hz CLI; it does not bundle a compiler. See the [VS Code guide](https://hertz-language.github.io/hertz-website/docs/vscode/) and the [extension repository](https://github.com/hertz-language/vscode-hertz) for publication details and release assets.

## Release references

- Core compiler: https://github.com/hertz-language/hertz/releases
- VS Code extension: https://github.com/hertz-language/vscode-hertz/releases
