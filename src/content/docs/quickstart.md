---
title: "Quickstart"
summary: "Explore the CLI and distinguish syntax examples from runnable programs."
status: "Experimental"
section: "Start here"
---

# Quickstart

This quickstart gets the current toolchain installed and explains what it can and cannot do today.

## Check the toolchain

```sh
hertz version
hertz status
```

The status command reports that the current release includes a Rust workspace scaffold and a status CLI. Parsing, type checking, intermediate representation, native code generation, and a production runtime are not implemented.

## Explore the proposed source syntax

The following is an illustrative Python-syntax-compatible example, not a program accepted by the current Hertz compiler:

```python
def greet(name: str) -> str:
    return f"Hello, {name}!"

message = greet("Hertz")
print(message)
```

Do not treat a code block on this page as a verified compilation test unless it is explicitly marked as executed by a compiler version. The current public CLI cannot execute this example.

## Where to go next

Read the [language specification](https://github.com/hertz-language/hertz/blob/main/docs/02-language-specification.md), [type-system proposal](https://github.com/hertz-language/hertz/blob/main/docs/03-type-system.md), and [roadmap](https://github.com/hertz-language/hertz/blob/main/ROADMAP.md).
