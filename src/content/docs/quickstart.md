---
title: "Quickstart"
summary: "Compile and run a small statically typed Hertz program with v0.0.5."
status: "Experimental"
section: "Start here"
---

# Quickstart

Install Hertz v0.0.5 first. Confirm the CLI:

~~~sh
hz --version
hz doctor
~~~

## Create a source file

Save the following as main.hz:

~~~python
def add(left: int, right: int) -> int:
    return left + right


def main() -> int:
    answer: int = add(19, 23)
    return answer
~~~

This uses Python-style def, indentation, annotations and calls. Function parameter and return annotations are required. Local scalar inference is available for supported expressions.

## Parse, check, compile and run

~~~sh
hz parse main.hz
hz check main.hz
hz compile main.hz
hz run main.hz
~~~

The sample program returns process exit code 42. hz run therefore exits with 42; this is expected for this example.

## JSON diagnostics

~~~sh
hz parse main.hz --format=json
hz check main.hz --format=json
~~~

On failure, structured diagnostic JSON is written to stderr. It contains a diagnostic code, severity, message, source and optional span/labels/notes/suggestions.

## Strict typing

~~~python
def identity(value: Any) -> Any:
    return value


def total(left: int, right: int) -> int:
    return left + right
~~~

Any is explicit and never inferred. It is permissive in semantic type compatibility but ownership rules still apply. object is a safe top type and does not permit arbitrary dynamic operations. Both Any and object are currently rejected by native code generation.

## Know the boundary

The parser implements the selected Hertz Python-style syntax profile, not all Python grammar. The static checker and native backend support narrower subsets. Consult the syntax profile, type system and core compatibility matrix before relying on a feature.

Spectrum package management, formatter, linter, test runner, LSP and debugger are not implemented in v0.0.5.
