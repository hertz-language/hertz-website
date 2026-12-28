---
title: "Standard library"
summary: "Current runtime library prototype and standard-library roadmap."
status: "Planned"
section: "Language"
---

# Standard library

Hertz v0.0.5 does not ship a complete Python-compatible standard library. The compiler/runtime repository contains a small runtime prototype and value/container foundations, but the required module inventory is a roadmap, not a claim that 50 modules are implemented.

## Compatibility rule

Python module names in the planning inventory do not imply Python API or behavioral compatibility. Each Hertz module needs its own API specification, semantics, version, ownership contract, implementation, tests and compatibility status before it can be described as available.

## Ecosystem repositories

The organization may contain HTTP, ORM, database, UI and testing repositories. Their existence does not imply that these packages are installable through hz, integrated with a stable package manager, or compatible with the v0.0.5 runtime.

Spectrum package management and package publishing are planned.
