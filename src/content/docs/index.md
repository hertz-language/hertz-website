---
title: "Introduction"
summary: "Hertz v0.0.5: a strictly statically typed language with a selected Python-style syntax profile."
status: "Experimental"
section: "Start here"
---

# Introduction

Hertz is an experimental, independent programming language implemented in Rust. Its source syntax uses a selected Python-style language profile, while its compiler, parser, semantic analysis, native code generator and CLI are implemented in Rust.

> **Current release: v0.0.5 — 2026-12-27.** The release includes a Hertz-owned Rust lexer/parser/AST, strict static checking for a limited semantic subset, a Cranelift native backend for a restricted executable subset, and the hz CLI with self-update and Linux/Windows installers.

## Language invariants

- Hertz source uses Python syntax forms. Do not introduce proprietary declaration or block syntax such as fn, let, braces, struct, trait or impl.
- Hertz targets a selected, versioned syntax profile, not the complete Python grammar or CPython runtime.
- Static typing is the default. Function parameters and return types require explicit annotations.
- Local scalar types can be inferred in the supported semantic subset. Inference does not make assignments dynamically typed.
- Any is an explicit type-system escape hatch; it is never inferred implicitly.
- object is a safe top type, not a dynamic escape hatch.
- Unsupported syntax or semantics must produce diagnostics. There is no CPython or C-source fallback.

## What works in v0.0.5

The hz CLI supports parse, check, object, link, compile, run, status, doctor and self-update. The native compiler can build and execute programs within its documented subset on supported x86_64 targets.

Parser acceptance, static semantic support and native execution are separate compatibility dimensions. A construct accepted by the parser is not automatically type-checkable or natively executable.

## Type-system boundary

Any and object are recognized and checked by the semantic type system. The current native backend rejects both because their runtime representations and ABI contracts are not implemented. This is an explicit limitation, not a promise of dynamic native execution.

## Package ecosystem direction

Spectrum is the planned package registry/catalog. Project initialization, dependency management, package search and publishing commands are reserved/planned, not implemented in v0.0.5.

## Maturity labels

- **Implemented:** present in the released source and verified by tests or release workflows.
- **Experimental:** implemented prototype with a restricted subset or limited guarantees.
- **Planned:** not implemented in the current release.
- **Proposal:** design work that has not been implemented.
