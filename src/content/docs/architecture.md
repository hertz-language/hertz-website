---
title: "Compiler architecture"
summary: "Implemented Rust frontend, semantic analysis, MIR, Cranelift and native linking."
status: "Experimental"
section: "Architecture"
---

# Compiler architecture

Hertz v0.0.5 is no longer a status-only CLI scaffold. The compiler is implemented in Rust and contains a working native compilation path for a restricted subset.

## Implemented pipeline

~~~text
Hertz source (.hz)
      |
      v
Hertz Rust lexer
      |
      v
Hertz AST and parser (selected Python-style profile)
      |
      v
Semantic lowering and strict type/ownership checks
      |
      v
Typed semantic IR -> MIR
      |
      v
MIR verification
      |
      v
Cranelift native object generation
      |
      v
Platform native linker
      |
      v
Native executable
~~~

The lexer, AST and parser are Hertz-owned Rust implementations. The production compiler no longer depends on Ruff's Python parser/AST crates.

## Compatibility dimensions

Parser acceptance does not imply semantic or native support. The parser accepts the selected syntax profile; semantic lowering handles a narrower executable subset and rejects unsupported constructs; the backend emits native code only for documented MIR/types.

## Type system

Static checking is the default. Function parameters and returns require explicit annotations. Supported local scalar initializers can be inferred. Reassignment remains type-checked. Any is explicit, permissive in semantic type compatibility and never inferred; object is a safe top type. Native codegen currently rejects both.

## Native backend and linker

Cranelift emits native objects for the implemented subset. The compiler links generated objects directly through platform linkers; it does not generate C source or use CPython as a fallback.

- Linux glibc x86_64: GNU ld and glibc development startup objects.
- Linux musl x86_64: the CLI distribution runs on musl; native program linking on musl hosts is not supported yet.
- Windows x86_64: MSVC linker and Windows SDK libraries.

## Remaining architecture work

The current compiler is experimental. Expression-level source mapping, broader grammar and semantic coverage, complete MIR invariants, runtime ABI/value representation, standard library, module loader, package manager, formatter, linter, test runner, LSP and debugger remain incomplete.
