---
title: "Runtime architecture"
summary: "Current native execution subset and runtime/ABI limitations."
status: "Experimental"
section: "Architecture"
---

# Runtime architecture

Hertz is an independent language. Generated Hertz programs must not embed, link, bundle, invoke or fall back to CPython.

## What exists in v0.0.5

The Rust workspace includes a small runtime prototype and a Cranelift native backend. The compiler can emit and link native executables for a restricted subset, including the documented signed-64-bit integer and strict boolean operations, supported control flow and direct calls.

This is not a complete general-purpose runtime. The implementation does not yet provide full Python object semantics, arbitrary-precision Python integers, exceptions, complete container/object behavior, a module loader or a standard library.

## Ownership and values

Ownership checks exist in the semantic implementation for the supported subset. A stable public runtime ABI, complete value/object representation, destruction and exception-unwinding contract, and full borrow/lifetime model remain under development.

## Any and object

The semantic type system recognizes explicit Any and safe top type object. Neither has a native runtime representation/ABI in v0.0.5, so the backend rejects them explicitly. Semantic acceptance is not a claim of native executability.

## Platform linking

Linux glibc native linking uses GNU ld and glibc development startup objects. Windows native linking uses MSVC linker and Windows SDK libraries. The musl artifact is a CLI distribution; native program linking on musl hosts is not supported yet.
