# Hertz Website

Official developer portal for Hertz v0.0.5, an experimental strictly statically typed language implemented in Rust with a selected Python-style syntax profile.

## Stack

- Astro 7 + TypeScript
- Astro content collection for Markdown documentation
- GitHub REST API for public contributors, releases and issues
- Static output suitable for GitHub Pages

## Development

~~~sh
pnpm install --frozen-lockfile
pnpm dev
~~~

## Validation and build

~~~sh
pnpm check
pnpm test
pnpm build
pnpm preview
~~~

## Routes

- / — v0.0.5 project home and contributor preview
- /docs/ — versioned documentation portal
- /playground/ — editable syntax preview; browser execution is intentionally unavailable
- /downloads/ — official release assets and checksums
- /contributors/ — contributor directory
- /issues/ — latest issues across official repositories
- /architecture/, /migration/, /status/, /learn/
- /api/docs.json, /api/status.json, /api/health.json — machine-readable metadata in static deployment output

## GitHub data

The site reads public data from hertz-language. Optionally set GITHUB_TOKEN in the build environment to raise API rate limits. It is server/build-time only and must never use a PUBLIC_ prefix.

## MCP

See MCP.md. Public JSON metadata is generated as part of the static site. A hosted Streamable HTTP MCP service is a separate deployment and is not claimed to be live.

## Hertz v0.0.5 scope

The core release includes a Hertz-owned Rust lexer/parser/AST, restricted static semantic checking, MIR verification, Cranelift native object generation, native linking, and the hz CLI with self-update and installers. It is not a complete Python implementation: the syntax profile is selected, and parser acceptance does not imply semantic or native execution support.

Any is explicit and never inferred; object is a safe top type. Both are recognized semantically but rejected by native code generation until runtime representation and ABI support exist. The musl artifact is a CLI distribution; native program linking on musl hosts is not supported. The complete standard library, package manager, formatter, linter, test runner, LSP, debugger and migration engine remain future work.

## VS Code integration

The official VS Code extension provides .hz file association, syntax highlighting, snippets and CLI-backed status, parse, check, compile and run commands, plus a dedicated output channel. It requires the standalone hz CLI; it does not bundle a compiler. See the [VS Code guide](https://hertz-language.github.io/hertz-website/docs/vscode/) and the [extension repository](https://github.com/hertz-language/vscode-hertz) for publication details and release assets.

## Release references

- Core compiler: https://github.com/hertz-language/hertz/releases/tag/v0.0.5
- VS Code extension: https://github.com/hertz-language/vscode-hertz/releases
