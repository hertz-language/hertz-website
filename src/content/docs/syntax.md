---
title: "Hertz syntax profile"
summary: "The selected Python-style syntax profile and compatibility boundaries."
status: "Experimental"
section: "Language"
---

# Hertz syntax profile

Hertz source is written using Python-style syntax. The v0.0.5 parser is a Hertz-owned Rust lexer/parser/AST implementation for a selected, versioned syntax profile. It does not target the complete Python grammar.

## Core syntax shape

~~~python
def add(left: int, right: int) -> int:
    return left + right


def main() -> int:
    result: int = add(20, 22)
    return result
~~~

Use Python def, indentation, annotations, expressions and compound statements. Do not introduce proprietary declarations or blocks such as fn, let, braces, struct, trait or impl.

## Three independent support levels

1. **Grammar/parser:** whether the selected Hertz parser accepts the syntax.
2. **Static semantics:** whether the type checker and ownership analysis understand the construct.
3. **Native execution:** whether MIR lowering and the Cranelift backend can emit it.

A parser-accepted class/decorator or expression does not imply that semantic lowering or native execution supports it. Unsupported constructs must produce diagnostics rather than being silently ignored.

## Typing

Function parameters and return types require explicit annotations. Supported local scalar values may be inferred. Any is explicit and never inferred; object is a safe top type. The native backend rejects both until their runtime/ABI support exists.

## Python compatibility boundary

Hertz does not promise complete Python grammar, CPython runtime behavior, Python standard-library compatibility, third-party Python package compatibility, or CPython extension compatibility. Dynamic execution, reflection, monkey-patching and CPython-specific behavior require explicit migration or native integration strategies.
