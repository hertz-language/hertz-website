---
title: "VS Code extension"
summary: "Install and use the Hertz VS Code extension with the standalone v0.0.5 hz CLI."
status: "Experimental"
section: "Tooling"
---

# VS Code extension

The official [Hertz VS Code extension repository](https://github.com/hertz-language/vscode-hertz) provides language support for `.hz` files and delegates compiler operations to the standalone Hertz CLI. The extension does not bundle a compiler or implement the language frontend itself.

## Requirements

1. Install the [Hertz v0.0.5 CLI](https://github.com/hertz-language/hertz/releases/tag/v0.0.5).
2. Verify that the executable is available:

~~~sh
hz --version
~~~

The CLI executable is named `hz` on Linux and macOS, and `hz.exe` on Windows. The v0.0.5 CLI release artifacts currently target Linux x86_64 (glibc and musl) and Windows x86_64. Native program linking has additional host linker requirements; see [installation](../installation/).

## Install the extension

Open the [VS Code extension releases](https://github.com/hertz-language/vscode-hertz/releases) and install a published VSIX asset when one is available:

~~~sh
code --install-extension path/to/hertz-language.vsix
~~~

The extension source and package metadata are maintained in the repository. Check its Releases page for the exact published extension version and VSIX filename; do not assume that the core compiler version and extension version are identical.

## Commands

The current extension source contributes these commands:

| Command Palette title | CLI operation |
|---|---|
| HZ: Show Status | `hz status` |
| HZ: Parse Current File | `hz parse file.hz --format=json` |
| HZ: Check Current File | `hz check file.hz --format=json` |
| HZ: Compile Current File | `hz compile file.hz` |
| HZ: Run Current File | `hz run file.hz` |
| HZ: Show Output | Opens the Hertz Output channel |

Parse and check diagnostics returned as structured JSON are mapped to the VS Code Problems panel. Compiler output is also available in the dedicated Hertz Output channel. Commands that operate on the active source file require a saved `.hz` document.

## Configure the CLI path

The extension resolves the executable in this order:

1. The explicit `hz.executable` setting, when configured.
2. A `target/release/hz` (or `target/release/hz.exe`) binary in an open workspace.
3. The executable found on the VS Code process `PATH`.

Set `hz.executable` to an absolute path when VS Code cannot see the CLI through its process environment. Example settings:

~~~json
{
  "hz.executable": "/home/you/.local/bin/hz"
}
~~~

On Windows, use the absolute path to `hz.exe`. Restart VS Code after changing the environment PATH if necessary.

## What the extension does not provide

The extension is an editor integration for the current CLI. It does not provide a language server, debugger, formatter, linter, test runner, refactoring engine, or complete Python compatibility. Syntax highlighting and editor diagnostics do not expand the compiler's supported syntax, semantic, or native-execution subsets.

For language and CLI limitations, read the [syntax profile](../syntax/), [type system](../type-system/) and [CLI reference](../cli/).
