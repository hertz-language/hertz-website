---
title: "Migration from Python"
summary: "Assess the Python subset and dependency boundary."
status: "Proposal"
section: "Language"
---

# Migration from Python

Hertz is not a drop-in replacement for CPython. The proposed migration path relies on a constrained statically analyzable subset and explicit dependency assessment.

## Migration categories

- **Candidate syntax:** Python-compatible source constructs accepted by a future frontend.
- **Dynamic behavior:** reflection, dynamic execution, monkey-patching, and runtime mutation may require redesign or diagnostics.
- **CPython-dependent packages:** require replacement or explicit migration; binary extensions do not load by default.
- **Native dependencies:** CPython-independent native libraries may be considered for a future Hertz ABI binding.

## HME status

The Hertz Migration Engine is a proposal. It is not currently available as a migration command or automated compatibility report. Read the [migration-engine design](https://github.com/hertz-language/hertz/blob/main/docs/13-migration-engine.md).
