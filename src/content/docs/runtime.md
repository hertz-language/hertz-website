---
title: "Runtime architecture"
summary: "The independent runtime requirement and proposed components."
status: "Proposal"
section: "Architecture"
---

# Runtime architecture

Hertz executables are intended to use an independently implemented runtime. The project explicitly rejects embedding, linking, bundling, invoking, or falling back to CPython.

## Proposed architecture

The architecture document describes the relationship between the frontend, typed intermediate representation, native code generation, linker, runtime, and standard library. Ownership, memory safety, error propagation, and ABI stability require explicit decisions.

## CPython boundary

CPython extensions are not assumed to load directly. CPython-specific object and runtime behavior must be redesigned or replaced. CPython-independent native libraries may be candidates for a future Hertz native extension ABI, subject to ABI and safety review.

## Availability

A production runtime and native executable pipeline are not present in the current release. See the [runtime architecture proposal](https://github.com/hertz-language/hertz/blob/main/docs/04-runtime-architecture.md).
