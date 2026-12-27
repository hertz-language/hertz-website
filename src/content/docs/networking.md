---
title: "Networking and async"
summary: "Current networking packages and runtime limitations."
status: "Planned"
section: "Ecosystem"
---

# Networking and async

The Hertz organization contains an HTTP ecosystem repository. Its presence does not mean that asynchronous networking is wired into the core compiler or runtime.

The long-term design must specify task scheduling, I/O readiness, cancellation, error propagation, resource ownership, and interoperability. Python-compatible `async` and `await` syntax must retain the established syntax shape if supported; the runtime semantics and available library integrations must be documented separately.

No end-to-end compiler/runtime async support is advertised by the current status CLI.
