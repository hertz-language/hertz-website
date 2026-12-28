---
title: "Migration from Python"
summary: "Assess source syntax, static semantics and CPython dependency boundaries."
status: "Proposal"
section: "Language"
---

# Migration from Python

Hertz is not a drop-in replacement for CPython. A Python-looking source file may still use syntax outside the selected Hertz profile, semantics the type checker does not support, or runtime/package behavior that Hertz does not provide.

## Assess three dimensions independently

- **Syntax:** is the construct accepted by the selected Hertz parser?
- **Semantics:** can Hertz statically type-check the construct with its ownership rules?
- **Runtime/package:** can the native backend execute it, and are its required libraries/modules available?

## Common migration boundaries

- Dynamic execution (eval/exec), reflection and monkey-patching are not general-purpose Hertz runtime features.
- CPython object model and CPython C API dependencies are not automatically supported.
- CPython binary extensions do not load directly into Hertz.
- Python standard-library modules and third-party Python packages are not automatically available.
- CPython-independent native libraries may be candidates for a future Hertz ABI, subject to explicit ownership, error and platform contracts.

## HME status

The Hertz Migration Engine (HME) remains a proposal. It is not a working hz migrate command or automated project compatibility scanner in v0.0.5.
