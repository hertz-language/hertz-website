---
title: "Installation"
summary: "Install Hertz v0.0.5 on Linux x86_64 or Windows x86_64."
status: "Experimental"
section: "Start here"
---

# Installation

The current stable release is [Hertz v0.0.5](https://github.com/hertz-language/hertz/releases/tag/v0.0.5). The compiler executable is named hz (hz.exe on Windows). The old hertz v0.0.3 executable is not the v0.0.5 CLI.

## Linux x86_64

The installer detects glibc or musl and downloads the matching release archive and SHA-256 checksum.

~~~sh
curl -fsSL https://github.com/hertz-language/hertz/releases/download/v0.0.5/install-hz.sh | sh
~~~

The default user installation directory is ~/.local/bin. Open a new terminal or refresh your shell command cache, then verify:

~~~sh
hz --version
hz doctor
~~~

Expected version output: hz 0.0.5.

The glibc compiler's native program linker requires GNU ld and glibc development startup objects. Install them on Debian/Ubuntu with:

~~~sh
sudo apt update
sudo apt install -y binutils libc6-dev
~~~

The musl archive makes the CLI runnable on musl distributions. Native program linking on musl hosts is not supported by this release; the native linker path remains glibc-based.

## Windows x86_64

Run the PowerShell installer:

~~~powershell
irm https://github.com/hertz-language/hertz/releases/download/v0.0.5/install-hz.ps1 | iex
~~~

The installer verifies the archive using SHA-256 and installs hz.exe under the user's LocalAppData Programs directory. Open a new terminal and verify:

~~~powershell
hz --version
hz doctor
~~~

Native program linking requires the MSVC linker and Windows SDK libraries. The installer distributes the compiler CLI; it does not install Visual Studio Build Tools.

## Manual download and checksum verification

Download the platform archive and matching .sha256 sidecar from the v0.0.5 release assets.

Linux:

~~~sh
sha256sum -c hz-linux-x86_64.tar.gz.sha256
tar -xzf hz-linux-x86_64.tar.gz
~~~

Windows PowerShell:

~~~powershell
$actual = (Get-FileHash .\hz-windows-x86_64.zip -Algorithm SHA256).Hash.ToLower()
$expected = ((Get-Content .\hz-windows-x86_64.zip.sha256 -Raw).Trim() -split '\s+')[0].ToLower()
if ($actual -ne $expected) { throw 'SHA-256 mismatch' }
Expand-Archive .\hz-windows-x86_64.zip -DestinationPath .\hz
~~~

## Update

~~~sh
hz self-update --check
hz self-update
~~~

The self-updater checks the latest stable GitHub release, verifies its SHA-256 sidecar and smoke-tests the downloaded executable before replacement. Use hz self-update --version 0.0.5 to request an explicit version.

## Uninstall old v0.0.3

The v0.0.3 command was named hertz; v0.0.5 is hz. There is no hertz uninstall command in v0.0.3. Locate and remove the old executable using command -v hertz and readlink -f "$(command -v hertz)". Do not remove your source checkout or project files. Install v0.0.5 separately and verify hz --version.
