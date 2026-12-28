---
title: "Contributing"
summary: "Contribute to the Rust compiler and Python-style Hertz language."
status: "Implemented"
section: "Community"
---

# Contributing

Hertz is an experimental independent language implemented in Rust. Contributions must preserve Python-style source syntax, strict static typing by default, explicit compatibility boundaries and the no-CPython-fallback rule.

## Core compiler development

~~~sh
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo test --workspace --all-features
cargo build --workspace --release
~~~

The v0.0.5 core CI also validates Linux glibc, Linux musl CLI distribution and Windows MSVC targets, runs native smoke tests and packages release artifacts.

## Contribution expectations

- Read the core language specification, type system and syntax profile.
- Do not introduce custom Hertz source syntax such as fn, let, braces, struct, trait or impl.
- Distinguish parser acceptance, semantic support and native execution.
- Add positive and negative tests, including unsupported cases.
- Never silently drop unsupported constructs or add CPython/C-source fallback.
- Update compatibility documentation and release notes with evidence.

See the official contribution guide at https://github.com/hertz-language/hertz/blob/main/CONTRIBUTING.md.
