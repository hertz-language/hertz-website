---
title: "CLI reference"
summary: "Implemented Hertz v0.0.5 commands and their current boundaries."
status: "Experimental"
section: "Tooling"
---

# CLI reference

The v0.0.5 executable is named hz (hz.exe on Windows). The old v0.0.3 executable was named hertz.

## Implemented commands

| Command | Responsibility |
|---|---|
| hz --help | Show command help |
| hz --version | Show compiler CLI version |
| hz status | Show implementation status |
| hz doctor | Inspect host linker/SDK prerequisites |
| hz parse file.hz | Parse source with the Hertz-owned Rust parser |
| hz check file.hz | Parse and statically check the supported subset |
| hz object file.hz | Emit a native object with Cranelift |
| hz link file.o | Link a Hertz object into an executable |
| hz compile file.hz | Compile and link a native executable |
| hz run file.hz | Compile, link and execute a native program |
| hz self-update | Update to the latest stable release |
| hz self-update --check | Check for a newer stable release without installing |
| hz self-update --version X.Y.Z | Install a requested release version |

## Diagnostic output

parse and check support text or JSON diagnostics:

~~~sh
hz parse main.hz --format=text
hz parse main.hz --format=json
hz check main.hz --format=json
~~~

Text diagnostics include source excerpts/carets where spans are available. JSON diagnostics are written to stderr when a command fails. A diagnostic includes code, severity, message, source, span, labels, notes and suggestions.

## Self-update and installation

The self-updater selects the release archive for the current supported target, downloads its SHA-256 sidecar, verifies the archive, smoke-tests the new executable and replaces the installed CLI. It avoids automatic downgrade to an older stable release.

Installers:
- Linux: install-hz.sh (glibc/musl x86_64 CLI distributions).
- Windows: install-hz.ps1 (Windows x86_64).

## Reserved/planned commands

Spectrum and project commands are not implemented yet: hz init, search, info, add, remove, install, list, update, build and publish.

Other planned developer tools include hz test, fmt, lint, doc, repl and lsp. Do not treat planned commands as working CLI features.

## Native linker requirements

Linux native program linking requires GNU ld and glibc development startup objects. Windows native program linking requires the MSVC linker and Windows SDK libraries. The musl archive supports running the CLI on musl distributions; native linking on musl hosts is not supported yet.
