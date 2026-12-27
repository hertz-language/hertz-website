---
title: "Introduction"
summary: "What Hertz is, its goals, and its current maturity."
status: "Experimental"
section: "Start here"
---

# Introduction

Hertz is an experimental statically typed, ahead-of-time compiled language project. Its design direction combines Python-compatible source syntax with an independently implemented native runtime.

> **Current status: experimental specification/prototype.** The released Rust workspace is a scaffold and status CLI. It does not yet parse or compile Hertz programs.

## Design goals

- Preserve Python syntax as a non-negotiable source-language constraint.
- Explore static typing and native ahead-of-time compilation.
- Keep the runtime independent from CPython: no embedding, linking, bundling, invocation, or fallback.
- Make Python migration explicit. Arbitrary dynamic Python and CPython binary extensions are not automatically compatible.
- Produce diagnostics for unsupported language features rather than silently changing semantics.

## What works today

The published CLI supports `hertz help`, `hertz version`, and `hertz status`. These commands report toolchain metadata and project status. There is no production compiler or executable-program runtime in the current release.

## The language direction

The proposed native source extension is `.hz`. The project also investigates a constrained `.py` frontend for statically analyzable Python programs. Both are intended to lower into a shared typed intermediate representation where semantics align. This is an architecture proposal, not an implemented compiler pipeline.

## Project maturity labels

- **Implemented:** present in released source and verifiable by a user.
- **Experimental:** prototype or research implementation with limited guarantees.
- **Proposal:** described in specification/design documents, not necessarily implemented.
- **Planned:** on the roadmap; not yet available.

Use the labels on this site when evaluating examples, APIs, and tooling.
