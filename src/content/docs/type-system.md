---
title: "Type system"
summary: "Strict static typing, local inference, Any and object in Hertz v0.0.5."
status: "Experimental"
section: "Language"
---

# Type system

Hertz v0.0.5 uses strict static checking by default. It is not a dynamically typed Python runtime.

## Explicit function signatures

Function parameters and return types require explicit annotations:

~~~python
def total(price: int, quantity: int) -> int:
    return price * quantity
~~~

## Local inference

The semantic checker infers local scalar types from supported literals, names and selected arithmetic, unary, comparison and boolean expressions. Inference does not disable type checking: incompatible reassignment is rejected. A local whose initializer cannot be inferred requires an explicit annotation.

~~~python
def calculate(value: int) -> int:
    result = value + 1
    return result
~~~

## Any

Any is an explicit opt-in dynamic type-system escape hatch. It is never inferred independently. Semantic assignability is permissive in both directions, and supported expressions propagate Any. Logical not produces bool. Ownership rules continue to apply; Any is not an ownership bypass.

~~~python
def echo(value: Any) -> Any:
    result = value
    return result
~~~

## object

object is a safe top type. A concrete value can be assigned to an object, but an object cannot be implicitly narrowed to an arbitrary concrete type. It does not enable arbitrary dynamic operations.

~~~python
def identity(value: object) -> object:
    return value
~~~

## Native backend limitations

The semantic type system recognizes both Any and object, but native code generation rejects them until runtime representations and ABI support exist. Do not infer native execution support from successful semantic type checking.

## Current primitive/backend subset

The native executable subset is narrower than the semantic type system. It primarily covers signed 64-bit integer and strict boolean operations, supported control flow and direct calls. Float MIR payloads are preserved but float native code generation remains unsupported. Python arbitrary-precision integer and general truthiness semantics are not implemented.
