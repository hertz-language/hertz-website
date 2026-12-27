---
title: "Compiler architecture"
summary: "Proposed compilation stages and shared typed IR."
status: "Proposal"
section: "Architecture"
---

# Compiler architecture

The proposed architecture has two source frontends, a shared typed IR, and a native backend/runtime boundary.

```text
Python-compatible source (.hz / constrained .py)
                 ↓
        Parsing and source mapping
                 ↓
       Name resolution / type analysis
                 ↓
             Typed IR
                 ↓
        Optimization (proposed)
                 ↓
          Native backend
                 ↓
       Independent runtime / ABI
```

This is a design model, not a description of a working compiler pipeline. The Rust workspace contains a scaffold and status CLI only. LLVM is an initial backend candidate, not an integrated or final selection.

Read the [compiler architecture](https://github.com/hertz-language/hertz/blob/main/docs/05-compiler-architecture.md) and [decision log](https://github.com/hertz-language/hertz/blob/main/docs/10-decision-log.md).
