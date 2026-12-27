---
title: "Installation"
summary: "Install the current Hertz command-line prototype."
status: "Implemented"
section: "Start here"
---

# Installation

The Hertz v0.0.3 release publishes Linux x86_64 and Windows x86_64 archives. Check the [Downloads page](../../downloads/) for the latest verified assets.

## Linux x86_64

1. Download `hertz-linux-x86_64.tar.gz` from the v0.0.3 release.
2. Download the matching `.sha256` checksum file.
3. Verify the archive with `sha256sum -c hertz-linux-x86_64.tar.gz.sha256` (check the expected filename in the checksum file).
4. Extract the archive using `tar -xzf hertz-linux-x86_64.tar.gz`.
5. Inspect the extracted files and place the executable in a directory on your PATH.

## Windows x86_64

1. Download `hertz-windows-x86_64.zip` and its matching checksum file.
2. Verify the checksum using a SHA-256 tool such as PowerShell's `Get-FileHash -Algorithm SHA256`.
3. Extract the archive and run the included executable from PowerShell.

## Verify

```sh
hertz version
hertz status
hertz help
```

These commands report the prototype version and implementation status. They do not compile a source file. The inspected v0.0.3 release assets include Linux x86_64 and Windows x86_64 archives plus matching `.sha256` files. No macOS binary was listed in those assets when this website was implemented. Verify the release page again before installing because future releases may add platforms.

## Build from source

The compiler repository is a Rust workspace. Install stable Rust and Cargo, clone the core repository, then follow its current README and CI commands. Build instructions may change with future releases.

```sh
git clone https://github.com/hertz-language/hertz.git
cd hertz
cargo build --workspace --release
```
