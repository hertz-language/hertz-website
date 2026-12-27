---
title: "Python syntax compatibility"
summary: "The source grammar constraint and the proposed compatibility boundary."
status: "Proposal"
section: "Language"
---

# Python syntax compatibility

Python syntax compatibility is a core Hertz requirement. Hertz should not introduce custom declaration or block syntax such as braces, `fn`, or `let`. Code examples must retain Python's familiar indentation, declarations, and expression forms.

## Compatibility is not runtime identity

Syntax compatibility does not imply that Hertz implements every Python behavior. The proposed frontend is a statically analyzable subset. Dynamic execution, reflection, monkey-patching, arbitrary metaprogramming, CPython object semantics, and CPython-specific extensions require explicit support decisions or migration diagnostics.

## Example direction

```python
def add(left: int, right: int) -> int:
    return left + right

result = add(20, 22)
```

This example demonstrates desired Python-compatible notation only. It has not been verified by the current compiler.

## Specification status

The language specification and compatibility matrix are evolving. Consult the source documents for accepted decisions and open questions. Do not infer that a feature is implemented merely because it is described in a proposal.
