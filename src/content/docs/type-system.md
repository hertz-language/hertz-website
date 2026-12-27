---
title: "Type system"
summary: "Static typing and type inference design."
status: "Proposal"
section: "Language"
---

# Type system

Hertz is designed around static typing. The type-system proposal describes explicit annotations, inferred types, diagnostics, and type information shared by compiler stages.

## Annotation example

```python
def total(price: float, quantity: int) -> float:
    return price * quantity
```

This demonstrates annotation syntax familiar to Python users. The current CLI does not type-check the example.

## Current availability

A complete type checker is not implemented in the released prototype. This page describes design direction, not a guarantee of supported type features. Track accepted rules and open decisions in the core repository's type-system document.
