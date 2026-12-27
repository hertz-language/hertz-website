---
title: "VS Code extension"
summary: "Install the Hertz editor extension from its GitHub release."
status: "Experimental"
section: "Tooling"
---

# VS Code extension

The Hertz organization publishes a VS Code extension repository and versioned VSIX assets.

## Install from a VSIX

1. Open the [extension releases](https://github.com/hertz-language/vscode-hertz/releases).
2. Download the latest `.vsix` asset.
3. Install it from the terminal:

```sh
code --install-extension hertz-language-0.0.2.vsix
```

4. Reload VS Code if prompted.

The extension's supported features are defined by its actual release contents. Syntax highlighting or editor language support does not imply that a compiler, debugger, formatter, or language server is implemented. Check the extension README and release notes for the exact feature set.
