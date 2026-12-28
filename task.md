# Hertz Website — Complete Website Upgrade

> **Project:** Hertz Programming Language
> **Repository:** `hertz-language/hertz-website`
> **Current stack:** Astro 7 + TypeScript
> **Primary objective:** Turn the current informational website into the official developer portal for the Hertz language, its tooling, contributors, releases, documentation, and AI integrations.

---

## 0. Execution rules

- [x] Inspect the existing website, all Hertz organization repositories, current language/runtime capabilities, release assets, and CI workflows before implementation.
- [ ] Keep all website claims aligned with the actual state of the compiler, runtime, standard library, package manager, and VS Code extension. Never present planned functionality as implemented.
- [x] Preserve the language's core compatibility requirement: Hertz source syntax must follow Python syntax. Do not invent custom syntax in documentation or playground examples.
- [x] Use the actual repository names, release tags, release assets, contributors, issue data, and source files. Do not fabricate contributors, avatars, versions, downloads, issue counts, or execution results.
- [ ] Prefer GitHub APIs and build-time/server-side data fetching for public organization data. Keep tokens and secrets out of browser bundles.
- [ ] Make the website responsive, accessible, SEO-friendly, and usable on mobile, tablet, and desktop.
- [ ] Add loading, empty, error, and rate-limit states for all remote data.
- [ ] Do not leave dead links, placeholder buttons, fake terminal output, or controls that do nothing.
- [ ] Keep components reusable and the implementation maintainable. Avoid one giant page/component.
- [ ] Update this checklist as work progresses. Mark a task complete only after implementation and verification.
- [x] Run formatting, type checks, Astro checks, production build, and relevant tests before considering the work complete.

## 1. Initial discovery and technical baseline

- [ ] Inspect all repositories in the `hertz-language` GitHub organization and identify their purpose:
  - Core language/compiler.
  - Runtime and standard library.
  - HTTP, ORM, UI, database, and other official packages.
  - VS Code extension.
  - Tests, documentation, examples, and tooling.
- [ ] Record the canonical repository list and URLs in a central website data/config module.
- [ ] Inspect current GitHub releases and tags for every distributable repository.
- [ ] Inspect the current CLI commands, supported platforms, installation process, and actual runnable examples.
- [ ] Identify whether the compiler can run in WebAssembly, browser worker, or a remotely hosted execution service. Verify feasibility before selecting the playground execution architecture.
- [ ] Inspect the existing Astro layout, routes, styles, dependencies, deployment workflow, and base URL configuration.
- [ ] Establish a consistent design system: typography, spacing, color tokens, borders, surfaces, buttons, cards, code blocks, and responsive breakpoints.
- [ ] Keep the existing project identity and create a polished developer-focused visual language for Hertz.

## 2. Global design system and theme support

- [x] Implement complete light and dark themes across every route and component.
- [x] Add a theme toggle in the global navigation with accessible labels and icons.
- [x] Support system preference on first visit using `prefers-color-scheme`.
- [x] Persist the user's explicit theme selection and restore it on navigation/reload.
- [x] Prevent a flash of the wrong theme during initial page rendering.
- [x] Define semantic CSS variables/tokens for page background, elevated surfaces, text, muted text, borders, accent, links, code surfaces, status colors, and focus rings.
- [ ] Ensure code editor, terminal, syntax highlighting, dropdowns, dialogs, and embedded playgrounds respond to theme changes.
- [ ] Verify WCAG AA contrast for normal text and interactive controls.
- [ ] Ensure keyboard focus is visible and controls have accessible names.
- [ ] Verify the complete site in both themes and at mobile widths.

**Acceptance criteria**
- Theme selection works on every page and persists after refresh.
- First-time visitors receive the operating-system theme preference.
- No hard-coded dark-only colors remain in shared components.
- Theme switching does not break code editor readability or syntax highlighting.

## 3. Navigation and site information architecture

- [x] Replace the current minimal navigation with a structured developer portal navigation.
- [x] Include links to Home, Documentation, Playground, Downloads, Contributors, Issues, Architecture, Migration, and GitHub.
- [ ] Add a mobile navigation menu with keyboard and screen-reader support.
- [ ] Add active route indication and sensible breadcrumbs on nested documentation pages.
- [x] Add a consistent footer with project repositories, documentation, releases, community/contribution links, and license information verified from repositories.
- [x] Add a global 404 page and useful not-found navigation.
- [x] Add page titles, descriptions, canonical URLs, Open Graph metadata, favicon, and sitemap.

## 4. Homepage

- [x] Redesign the homepage as the main entry point for developers evaluating Hertz.
- [x] Clearly explain what Hertz is, its Python-syntax compatibility direction, native compilation goals, runtime model, and current maturity.
- [x] Add primary calls to action: Get Started, Open Playground, Download, Read Documentation, and View GitHub.
- [ ] Show the latest stable/pre-release version only when verified from GitHub releases.
- [ ] Add a concise feature/architecture overview with links to detailed documentation.
- [ ] Add a getting-started code example with copy support and a link to run it in the playground.
- [ ] Add a release/updates preview backed by real release data.
- [x] Add a contributor showcase section on the homepage.
- [x] Display contributor avatars and names in a horizontal auto-scrolling strip/carousel.
- [x] Pause automatic scrolling on hover, focus, and reduced-motion preference. Provide manual controls where appropriate.
- [x] Avoid duplicate entries in the contributor strip and handle missing avatars with initials/fallback artwork.
- [x] Add a clear link to the dedicated Contributors page.
- [x] Add an organization/repository overview with links to official repositories.
- [ ] Include a clear experimental/stability notice where appropriate; never overstate language capabilities.

**Acceptance criteria**
- Homepage gives a new developer a clear next step.
- Contributor strip uses real GitHub contributor identities and avatar URLs.
- Auto-scroll is smooth, accessible, and respects reduced motion.
- All displayed version and capability claims are grounded in source data.

## 5. Dedicated Playground

- [ ] Create a dedicated `/playground` route.
- [ ] Build an editor-and-output interface suitable for writing Hertz programs.
- [ ] Add syntax highlighting based on the actual Hertz/Python-compatible grammar and the official VS Code extension grammar where reusable.
- [ ] Add line numbers, editor resizing, copy, reset, and example selection.
- [ ] Add Run and Stop controls with keyboard shortcuts.
- [ ] Display stdout, stderr, compiler diagnostics, exit status, and execution duration when available.
- [ ] Provide useful empty, compiling, running, success, compilation-error, runtime-error, timeout, and service-unavailable states.
- [ ] Add example programs based on syntax and features that are actually supported by the current compiler.
- [ ] Add shareable playground URLs or encoded snippets, with sensible size limits and no unsafe execution.
- [ ] Add a clear indication of compiler/runtime version used for execution.
- [ ] Add execution limits: request timeout, memory/CPU limits, source-size limits, concurrency/rate limits, and abuse protection.
- [ ] Never execute arbitrary user code in the website server process without a secure isolation boundary.
- [ ] Do not simulate execution or return hard-coded output while claiming that code ran.

### Playground execution architecture — required investigation

- [ ] Evaluate browser-side WebAssembly execution if the current compiler can be compiled to WASM without compromising functionality.
- [ ] Otherwise design a separate sandboxed execution service/container with strict resource limits and an explicit API contract.
- [ ] Keep the UI independent of the execution provider through a typed execution-client interface.
- [x] Document the chosen architecture, security boundaries, deployment requirements, and limitations.
- [x] If a real execution backend is not yet available, ship the editor shell only with a clear disabled/unavailable state. Do not fake a working playground.

**Acceptance criteria**
- A supported Hertz example can be executed and its real result is shown.
- Invalid code returns useful diagnostics.
- Execution is isolated and bounded.
- Unsupported features are clearly communicated.

## 6. Dedicated Contributors page

- [x] Create a `/contributors` page.
- [x] Fetch contributors from the official Hertz organization repositories using GitHub's public API.
- [x] Aggregate contributors across the selected official repositories.
- [x] Deduplicate by GitHub login/user ID and calculate contribution counts using a clearly documented method.
- [x] Display avatar, display name, GitHub username, contribution count (only when supported by source data), and profile link.
- [ ] Add repository filters and sorting options where data supports them.
- [ ] Add loading skeletons, empty states, API errors, and rate-limit messaging.
- [ ] Use lazy-loaded images and sensible image dimensions.
- [ ] Add an optional contribution CTA linking to contribution guidelines.
- [ ] Do not infer personal information or invent biographies.
- [ ] Add attribution/link back to GitHub.

**Acceptance criteria**
- Every listed contributor is backed by GitHub data.
- Avatar and profile links resolve to the corresponding GitHub account.
- Duplicate users are merged across repositories.
- The page remains useful if one repository's contributor endpoint fails.

## 7. Downloads and Releases

- [x] Create a dedicated `/downloads` page and a `/releases` route (or a unified releases page with clear sections).
- [x] Present releases for the Hertz language/compiler, VS Code extension, and other official distributable tools/packages.
- [ ] Discover official distributable repositories from the organization; do not assume every repository publishes binaries.
- [x] Fetch release tags, release names, publication dates, notes, prerelease status, and downloadable assets from GitHub.
- [ ] Provide platform/architecture selectors only when matching release assets exist (Linux, macOS, Windows; x64/ARM64 as applicable).
- [x] Display asset filename, file size, checksum/signature when published, and direct download link.
- [x] Clearly distinguish stable releases, prereleases, source archives, editor extensions, and package releases.
- [ ] Add installation instructions for each supported platform, based on verified release assets and repository instructions.
- [ ] Add VS Code extension install link and Marketplace version only when the official listing is confirmed.
- [x] Show "No binary release available" rather than generating a false download link.
- [x] Link to the original GitHub release and changelog.
- [ ] Add latest release highlights and version history.
- [ ] Add cache/revalidation and graceful fallback for GitHub API errors.

**Acceptance criteria**
- Every download points to a real official asset or official marketplace listing.
- Version, date, asset size, and prerelease labels match GitHub.
- Users can distinguish language releases from editor extension releases.
- No fabricated platform builds or package versions are shown.

## 8. Repository issues page

- [x] Create a dedicated `/issues` page showing issues across official Hertz repositories.
- [x] Add repository selector/filter and an "All repositories" view.
- [x] Display issue title, number, repository, labels, state, author, created/updated date, and GitHub link.
- [x] Support open/closed state filters and text search.
- [ ] Support pagination or incremental loading; do not load every issue at once.
- [x] Exclude pull requests from issue lists by default, with an optional pull-request view only if useful.
- [ ] Show repository identity clearly so issue numbers are not ambiguous.
- [ ] Add useful empty, loading, error, and rate-limit states.
- [ ] Use GitHub's search/issues API or repository issues API with correct pagination and caching.
- [x] Preserve GitHub as the source of truth; issue actions should open GitHub rather than implying in-site issue management.
- [ ] Add links to create a new issue using each repository's issue tracker.

**Acceptance criteria**
- Issues are grouped/filtered by their actual repository.
- Search and state filters work together.
- Every issue links to the correct GitHub issue.
- Pull requests are not accidentally presented as issues.

## 9. Detailed documentation portal

- [x] Create a dedicated documentation information architecture under `/docs`.
- [x] Provide a sidebar with nested sections, active page state, mobile drawer, and breadcrumbs.
- [x] Add documentation search with keyboard navigation.
- [x] Add previous/next page navigation and table of contents for long pages.
- [ ] Add copy buttons to all code blocks.
- [ ] Add syntax highlighting and a consistent code-block theme in light and dark mode.
- [ ] Add "Edit this page" links to the correct GitHub source file.
- [ ] Add last-updated metadata only when it can be obtained reliably.
- [x] Ensure documentation is readable on mobile and long code lines can be scrolled horizontally.
- [ ] Add version labels where behavior differs between versions.
- [x] Separate language specification, implemented features, proposals, runtime behavior, and roadmap clearly.

### Required documentation sections

- [ ] Introduction: what Hertz is, goals, non-goals, current status, and design principles.
- [ ] Installation: prerequisites, supported operating systems/architectures, installation methods, verification, and uninstall.
- [ ] Quickstart: create a file, write a supported program, run/build it, and understand output.
- [ ] Language syntax: Python syntax compatibility, indentation, identifiers, literals, operators, expressions, statements, functions, classes, modules, and imports — only to the level implemented or explicitly marked as specification.
- [ ] Type system: supported types, inference, annotations, generics/constraints if implemented, and diagnostics.
- [ ] Standard library: module-by-module API reference with availability/version labels.
- [ ] CLI reference: every implemented command, options, examples, exit codes, and error messages.
- [ ] Project structure and module/package organization.
- [ ] Error handling and diagnostics.
- [ ] Runtime and memory/ownership model.
- [ ] Native compilation and target support.
- [ ] Interoperability and FFI/extension ABI status.
- [ ] Networking and async behavior, including actual support and limitations.
- [ ] Testing, formatting, linting, and debugging.
- [ ] Package/dependency management, if implemented.
- [ ] VS Code extension installation, features, commands, and troubleshooting.
- [ ] Migration from Python: supported subset, unsupported dynamic behavior, dependency limitations, and migration workflow.
- [ ] Architecture: frontend, parser, semantic analysis, IR, code generation, linker, runtime, and package boundaries.
- [ ] Contributing: development setup, build/test commands, coding standards, issue/PR workflow.
- [ ] FAQ, troubleshooting, known limitations, and security considerations.
- [ ] Changelog/release notes and compatibility policy.

### Runnable documentation examples

- [ ] Create a reusable `RunnableExample` component for documentation pages.
- [ ] Each runnable example must contain source code, a Run action, actual output/diagnostics, reset, copy, and a link to open the example in the full playground.
- [x] Use the same real execution API/runtime as the playground; do not create a second fake runner.
- [ ] Include expected output only as a reference when execution is unavailable; visually distinguish expected output from observed execution output.
- [ ] Add examples for basic syntax, variables, control flow, functions, collections, types, modules, errors, and standard-library features as each becomes supported.
- [ ] Verify every example in CI against the actual Hertz compiler/test runner where possible.
- [ ] Attach feature/version compatibility metadata to examples.
- [ ] Add clear badges/labels for "Runnable", "Specification", "Planned", or "Not yet supported".
- [ ] Ensure code samples use Python-compatible syntax and do not introduce custom syntax.

**Acceptance criteria**
- Documentation is navigable, searchable, and usable on mobile.
- Every code sample is classified accurately.
- Runnable examples execute through the same backend as the playground.
- No expected output is misrepresented as a live execution result.

## 10. MCP endpoint and AI-readable documentation

**Goal:** Allow MCP-compatible AI clients and coding agents to discover official Hertz documentation and retrieve accurate language/tooling guidance while working in user projects.

- [ ] Define the official MCP service URL and publish it in the documentation and website footer.
- [ ] Implement a standards-compliant MCP server using the current official Model Context Protocol specification and supported transport (prefer Streamable HTTP for remote clients).
- [ ] Host the MCP service separately from static documentation pages if the Astro static deployment cannot host persistent/streamable endpoints.
- [ ] Publish the exact endpoint URL, transport, authentication policy (if any), and setup instructions. Do not publish a placeholder endpoint as working.
- [x] Add an AI integration page at `/docs/ai-integration` explaining setup for MCP-compatible clients and coding agents.
- [ ] Provide copyable configuration examples for supported MCP clients, with environment variables/placeholders for any required URL or token.
- [ ] Provide a no-auth read-only public documentation mode if possible; protect any write, execution, or administrative capability separately.
- [ ] Expose read-only MCP tools such as:
  - `search_hertz_docs`: search official documentation/specification.
  - `get_hertz_doc`: retrieve a complete documentation page/section.
  - `get_hertz_api_reference`: retrieve API/standard-library reference by symbol/module.
  - `get_hertz_language_status`: report implemented, experimental, proposed, and unsupported features.
  - `get_hertz_examples`: retrieve verified examples with source, expected/observed output distinction, and compatibility metadata.
  - `get_hertz_cli_reference`: retrieve verified CLI commands/options.
  - `get_hertz_releases`: retrieve current language/tooling release metadata.
  - `get_hertz_repositories`: list official repositories and their purpose.
- [ ] Use stable, documented JSON schemas for all MCP tool inputs and outputs.
- [x] Return source URLs, version information, and status metadata with results so agents can cite/verify guidance.
- [ ] Make search results rank official docs/specification above proposals and community content.
- [x] Clearly label the source as implemented behavior, specification, proposal, or roadmap.
- [ ] Add pagination and sensible response-size limits.
- [ ] Add caching, request validation, timeouts, observability, and rate limiting.
- [x] Do not expose secrets, private repository contents, private user data, or unrestricted filesystem access.
- [x] Do not let the MCP server execute arbitrary Hertz/Python code. If remote execution is later exposed, isolate it behind a separate hardened service and explicit opt-in tool.
- [ ] Add MCP protocol tests and tool schema tests.
- [ ] Add a health endpoint and deployment/monitoring documentation.
- [ ] Document how any AI client can connect, discover tools, search Hertz docs, and retrieve a verified code example.

### MCP documentation examples

- [ ] Show the exact remote endpoint and transport after deployment is verified.
- [ ] Include setup examples for generic MCP clients and selected popular coding agents where configuration formats are confirmed.
- [ ] Include a sample tool discovery flow and sample read-only documentation query.
- [ ] Explain that MCP improves documentation retrieval; it does not guarantee that an AI-generated program compiles.
- [ ] Explain how documentation versions and language releases are represented to avoid outdated guidance.

**Acceptance criteria**
- A real MCP client can connect to the published endpoint and discover tools.
- Read-only tools return valid, structured, source-linked Hertz information.
- No endpoint or tool is advertised as live before deployment and integration tests pass.
- The MCP service does not provide unrestricted code execution or repository write access.

## 11. GitHub data integration and caching

- [ ] Centralize GitHub organization/repository configuration.
- [ ] Use GitHub REST or GraphQL APIs with typed response models.
- [ ] Prefer server-side/build-time fetching and cache public data with revalidation.
- [ ] Keep any GitHub token server-only; never prefix secrets with public environment variable names.
- [ ] Support unauthenticated public API rate limits gracefully.
- [ ] Add optional authenticated server-side requests if needed for higher rate limits.
- [ ] Cache contributors, releases, repository metadata, and issues independently.
- [ ] Define fallback behavior when GitHub is unavailable or rate limited.
- [ ] Avoid making the entire website fail when one data source is unavailable.
- [ ] Add tests for API pagination, missing fields, empty repositories, and errors.

## 12. Performance, accessibility, SEO, and quality

- [ ] Optimize images, lazy-load contributor avatars, and avoid layout shifts.
- [ ] Keep JavaScript minimal on content pages; use client-side hydration only where interaction requires it.
- [ ] Optimize fonts and avoid blocking external requests.
- [ ] Add semantic HTML landmarks and accessible forms/controls.
- [ ] Support keyboard-only navigation and reduced-motion preferences.
- [x] Add metadata, Open Graph, Twitter cards, canonical links, sitemap, and robots configuration.
- [ ] Add structured data where appropriate and factually supported.
- [ ] Verify links and internal route navigation.
- [ ] Target strong Core Web Vitals and Lighthouse performance/accessibility/SEO scores.
- [ ] Test desktop, tablet, and mobile layouts.
- [ ] Test both light and dark themes.
- [ ] Add unit/component tests for theme, filters, contributor aggregation, release rendering, and issue rendering.
- [x] Add browser end-to-end tests for theme persistence, main portal routes, and playground non-execution state. (Search/filters still need expanded interaction tests.)
- [ ] Add CI checks for formatting, type checking, Astro validation, tests, and production build.

## 13. Deployment and operations

- [ ] Inspect the current GitHub Pages/hosting workflow and preserve the correct deployment target.
- [ ] Verify Astro `site` and `base` configuration for the production domain and project hosting.
- [ ] Ensure all internal links and assets work with the deployed base path.
- [ ] Decide and document hosting for dynamic GitHub data/API routes and the MCP service. Static hosting alone must not be assumed to support these services.
- [x] Add environment variable documentation and an example env file containing placeholders only.
- [ ] Add health checks, logs, and deployment verification for any backend services.
- [ ] Add preview deployment or staging validation if supported by the current infrastructure.
- [ ] Verify custom domain, HTTPS, redirects, sitemap, and robots configuration after deployment.

## 14. Suggested implementation phases

### Phase A — Foundation
- [ ] Repository/data discovery.
- [ ] Design tokens and responsive shared layout.
- [ ] Light/dark theme.
- [ ] Navigation, footer, metadata, and 404.

### Phase B — Community and releases
- [ ] GitHub API client and caching layer.
- [ ] Homepage redesign and contributor preview.
- [ ] Contributors page.
- [ ] Downloads/releases page.
- [ ] Repository issues page.

### Phase C — Documentation
- [ ] Documentation IA, sidebar, search, breadcrumbs, and code blocks.
- [ ] Write/port verified language, CLI, runtime, standard-library, extension, and contribution documentation.
- [ ] Runnable example component and CI validation.

### Phase D — Playground
- [ ] Validate WASM or sandbox service feasibility.
- [ ] Implement execution backend and security controls.
- [ ] Implement dedicated playground UI.
- [ ] Integrate runnable documentation examples with the same runner.

### Phase E — MCP for AI tools
- [ ] Implement and test MCP server.
- [ ] Add documentation search/retrieval/status/examples/release tools.
- [ ] Deploy endpoint and verify with a real MCP client.
- [ ] Publish AI integration instructions and client configuration examples.

### Phase F — Final quality and release
- [ ] Accessibility, responsive, theme, performance, and SEO audit.
- [ ] Unit, integration, and end-to-end tests.
- [ ] Production build and deployment validation.
- [ ] Verify every link, release asset, GitHub data view, runnable example, and MCP tool.
- [ ] Update README with local development, architecture, environment variables, and deployment instructions.
- [ ] Record completed work and known limitations in this task file.

## 15. Definition of done

The website upgrade is complete only when:

- [ ] Light and dark themes work across all routes.
- [ ] Homepage includes a real contributor auto-scroll preview and links to the full contributors page.
- [ ] Contributors page shows real GitHub avatars and profile links.
- [ ] Downloads/releases page shows verified releases and assets for language, extension, and other official distributables.
- [ ] Issues page displays and filters real issues by official repository.
- [ ] Documentation is detailed, searchable, version/status-aware, and user friendly.
- [ ] Runnable examples and the playground show actual compiler/runtime results, or clearly state that execution is unavailable until the backend is ready.
- [ ] MCP endpoint is deployed, tested with a real MCP client, and documented for AI coding tools.
- [ ] All claims reflect actual Hertz implementation status.
- [ ] Mobile, keyboard navigation, accessibility, SEO, and performance checks pass.
- [x] CI checks, production build, build-artifact verification, browser smoke tests, and production dependency audit pass locally.
- [ ] Deployment is verified on the official website domain.
- [x] This checklist is updated with completion evidence and remaining limitations.

---

## Current implementation status — Hertz v0.0.5 website refresh (27 December 2026)

### Completed in this update

- [x] Align homepage title, description, release marker and feature claims with the published Hertz v0.0.5 release.
- [x] Replace stale v0.0.3 status-only/scaffold claims with the verified Rust frontend, restricted static checker, MIR verification, Cranelift backend, native linking and hz CLI scope.
- [x] Rewrite all 14 documentation collection pages: introduction, installation, quickstart, CLI, architecture, runtime, type system, syntax, migration, standard library, networking/async, contributing, VS Code and AI/MCP integration.
- [x] Update Linux glibc/musl and Windows x86_64 install/update/checksum guidance.
- [x] Document the old hertz v0.0.3 CLI name and the v0.0.5 hz executable migration without suggesting removal of source repositories.
- [x] Update architecture and status pages with the real v0.0.5 pipeline and support boundaries.
- [x] Update machine-readable status and documentation JSON APIs to version 0.0.5.
- [x] Update Downloads installation guidance and Playground messaging. Browser execution remains intentionally disabled; it does not fake compiler output.
- [x] Update website package metadata to 0.0.5 and website README.
- [x] Add build verification for v0.0.5 metadata and all 14 documentation entries.
- [x] Add Playwright checks for v0.0.5 homepage, status, docs, APIs and the non-executing browser playground.
- [x] Verify the quickstart source against the actual v0.0.5 compiler: parse and check passed; run returned expected process exit code 42.
- [x] Run Astro check, production build, build metadata verification, all documentation route tests, production dependency audit and Playwright browser tests.

### Verified locally

- Astro check: zero errors and zero warnings; six deprecation hints remain from Astro's compatibility z export in the content schema.
- Production build: passed; 24 static pages generated.
- Build verification: passed; 28 required artifacts and 14 documentation entries validated for v0.0.5.
- Playwright: 8/8 browser tests passed.
- Quickstart compiler verification: hz parse and hz check passed; hz run exited 42 as expected.

### Remaining / not claimed complete

- [ ] Full WCAG AA and Lighthouse performance/accessibility/SEO audit.
- [ ] Browser-side compiler execution service; Playground remains a syntax preview by design.
- [ ] Hosted MCP endpoint; MCP remains documented as planned.
- [ ] Dedicated VS Code extension v0.0.5-compatible update has not yet been published; website links to official extension releases and distinguishes the local update branch from a published VSIX.
- [ ] Verify deployment on the official website domain and GitHub Pages base path.
- [ ] Commit/push/PR and deployment after final review; no website changes have been pushed as part of this local update.

Release reference: https://github.com/hertz-language/hertz/releases/tag/v0.0.5

### Final verification pass — 28 December 2026

- [x] Re-checked core v0.0.5 release metadata and documented the published CLI name, selected syntax profile, strict typing, native-subset boundaries and installer targets.
- [x] Re-checked the VS Code extension source and package manifest: `.hz` association, grammar/snippets, six commands, JSON diagnostic mapping, output channel and `hz.executable` resolution.
- [x] Rewrote the VS Code guide with command mapping, CLI setup, executable lookup order and explicit non-goals.
- [x] Clarified that extension package version/publication is independent from the core compiler release; link to the extension Releases page rather than guessing a VSIX filename/version.
- [x] Production Astro check/build and build-artifact verification passed after the documentation update: 24 static pages, 28 required artifacts and 14 docs entries.
- [x] Run the Playwright suite after final edits: 10/10 tests passed locally. Public deployment verification remains pending.
- [ ] Commit and push the preserved website work branch after browser tests pass.


## Contributor portal programme — December 2026 review

Scope: turn the current contributor directory and contributing article into a usable, evidence-backed onboarding and contribution-discovery portal. The website must use GitHub as the source of truth and must not invent issue, contributor or activity data.

### P0 — Contributor entry point and discovery
- [x] C-021 Create a dedicated /contribute/ landing page with clear paths for first-time, Rust/compiler, testing, documentation and website contributors.
- [x] C-022 Add a beginner pathway with prerequisites, realistic time expectations, first issue, local setup and PR steps.
- [x] C-023 Add a compiler contribution pathway that links to the core repository architecture and Rust workspace map.
- [x] C-024 Add documentation contribution instructions with examples of useful changes requiring no compiler expertise.
- [x] C-025 Add testing pathway for parser fixtures, CLI integration tests and regression tests.
- [x] C-026 Add website contribution pathway for Astro, TypeScript, accessibility and documentation UX.
- [x] C-027 Add a live good-first-issue feed backed by GitHub APIs and curated repository/label allowlists.
- [x] C-028 Add repository filtering to contribution discovery.
- [x] C-029 Add skill/difficulty filtering and clear empty/error/rate-limit states.
- [x] C-030 Add a clear issue-to-PR-to-review-to-merge contribution lifecycle.

### P1 — Contributor information and recognition
- [ ] C-031 Upgrade contributor page to include supported repository filters and meaningful sorting.
- [ ] C-032 Add source attribution and explain what GitHub contribution counts represent and their limitations.
- [ ] C-033 Add first-time contributor recognition only from verified merged PR data.
- [ ] C-034 Add contributor spotlights with opt-in and a defined factual editorial process.
- [ ] C-035 Add technical contribution highlights linked to actual PRs/releases.
- [ ] C-036 Add maintainer/area-owner information only when approved and verified.
- [ ] C-037 Add community activity links to GitHub Discussions and other verified official channels.
- [ ] C-038 Add contributor metrics with clear definitions and date ranges.

### P1 — GitHub data reliability
- [x] C-046 Centralize contributor, issue, pull-request and repository API access behind typed clients.
- [x] C-047 Add pagination for issue and pull-request discovery instead of fixed per-repository slices.
- [ ] C-048 Add resilient caching/revalidation for contributors, issues and repository data.
- [ ] C-049 Test missing fields, partial repository failure, empty issue feeds, API rate limits and network timeouts.
- [x] C-050 Ensure build-time/static generation does not make the contributor discovery data permanently stale; select and document a compatible revalidation approach for the current static hosting.

### Quality and acceptance
- [ ] Add Playwright tests for contribution filters, external GitHub links, empty state, API failure and mobile navigation.
- [ ] Verify accessibility and keyboard interactions for every filter and CTA.
- [ ] Keep reduced-motion behavior on contributor showcase and avoid forced auto-scroll for reduced-motion users.
- [ ] Verify all displayed contributor and activity data against GitHub source records.
- [ ] Make every suggested beginner task link to an existing issue with a complete acceptance criteria section.
- [ ] Do not claim Projects V2, Discussions, Codespaces or a community server is enabled until verified in GitHub organization settings.
