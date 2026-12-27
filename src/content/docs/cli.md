---
title: "CLI reference"
summary: "Commands available in the current status CLI."
status: "Implemented"
section: "Tooling"
---

# CLI reference

The v0.0.3 command-line program is a small status CLI. It is not a compiler yet.

| Command | Behavior | Status |
| --- | --- | --- |
| `hertz help` | Print command help and prototype status. | Implemented |
| `hertz --help` | Print command help. | Implemented |
| `hertz version` | Print the CLI version. | Implemented |
| `hertz status` | Print current implemented and missing capabilities. | Implemented |

Unknown commands print an error and return exit code 2. The CLI explicitly reports that compiler functionality is not implemented.

## Example

```sh
hertz version
# hertz 0.0.1   (version depends on the installed release)

hertz status
# Experimental specification/prototype
# Parser, type checker, native backend and runtime: not implemented
```

The output comments above are illustrative; the exact installed binary reports its own version and status text.
