---
title: "Contributing"
summary: "Development setup and project contribution guidance."
status: "Implemented"
section: "Community"
---

# Contributing

Hertz is an experimental language research and prototype project. Contributions should prioritize clear semantics, Python syntax compatibility, independent-runtime constraints, static diagnostics, memory safety, and reproducible tests.

## Before opening a pull request

- Read the product vision and relevant documents under `docs/` in the core repository.
- Check the decision log and current roadmap.
- Search existing issues and proposals.
- Describe Python compatibility impact, runtime and compiler consequences, security implications, and testable acceptance criteria.

## Development checks

The core Rust workspace CI runs formatting, Clippy, tests, and release builds. Use the commands in the repository README and CI workflow. Do not claim performance improvements without reproducible benchmark methodology.

## Important constraints

- Do not introduce CPython embedding or fallback.
- Do not use non-Python custom syntax for Hertz source.
- Do not claim package compatibility without evidence.
- Document platform and ABI limitations.

Read the [official contribution guide](https://github.com/hertz-language/hertz/blob/main/CONTRIBUTING.md).
