---
title: "Networking and async"
summary: "Networking ecosystem direction and current compiler/runtime boundaries."
status: "Planned"
section: "Ecosystem"
---

# Networking and async

Hertz v0.0.5 does not provide an end-to-end supported networking or async runtime. Organization repositories and experiments do not imply that their APIs can be imported or executed by the core compiler.

A future networking/runtime contract must specify task scheduling, I/O readiness, cancellation, error propagation, resource ownership, TLS verification and platform behavior. Python-style async/await syntax must remain Python-shaped if adopted, but syntax support, semantic support and runtime availability must be tracked independently.

The hz v0.0.5 CLI does not provide a production networking stack, async scheduler or package manager.
