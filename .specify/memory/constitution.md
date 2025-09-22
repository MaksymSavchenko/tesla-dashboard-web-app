<!--
Sync Impact Report
- Version change: none → 0.1.0
- Modified principles: (new file) — none renamed
- Added sections: Minimal Requirements, File Layout, Build & Deploy, Accessibility, Hosting & CI, Governance
- Removed sections: none
- Templates requiring updates: `.specify/templates/plan-template.md` ⚠ pending
  `.specify/templates/spec-template.md` ⚠ pending
  `.specify/templates/tasks-template.md` ⚠ pending
- Follow-up TODOs: none (all placeholder values populated)
-->

# Constitution: Static Web App (minimal template)

- **Project:** Static Web App (template)
- **CONSTITUTION_VERSION:** 0.1.0
- **RATIFICATION_DATE:** 2025-09-21
- **LAST_AMENDED_DATE:** 2025-09-21

## Purpose

Provide the bare-minimum, testable requirements for a static web application derived from the project template. This constitution defines the minimal deliverables, build/dev expectations, deployment contract, and governance for small single‑page or multi‑page static sites.

## Principles

1. Minimal Deliverables (MUST)
   - The repository MUST contain the following files and directories at repository root (or documented equivalents):
     - `index.html` — entry HTML file with proper `lang` attribute and `<meta name="viewport">`.
     - `styles/` or `styles.css` — CSS for visual styling.
     - `assets/` — images, fonts, and other static assets.
     - `dist/` or `docs/` — build output (artifact directory) used for deployment. If the project uses direct-root publishing (no build), `dist/` MUST exist or be producible by `npm run build`.
     - `404.html` (recommended) for static hosting fallbacks.
     - `LICENSE` — a repository license file.

2. Metadata & Accessibility (MUST)
   - Every page MUST include: a meaningful `<title>`, a `<meta name="description">`, and `lang` on the `<html>` element.
   - Images MUST include `alt` text; decorative-only images MUST use empty `alt=""` and be marked appropriately.
   - Keyboard navigation and focus order MUST be preserved; pages MUST be usable without a mouse.
   - Color contrast MUST meet at least WCAG AA for body text.

3. Build & Development (MUST)
   - The repository MUST document two scripts (in `package.json`) or equivalent commands:
     - `dev` — start a local static server that serves the project for development (e.g., `npx serve` or `npx http-server`), or run the project's dev tool.
     - `build` — produce the production-ready site into `dist/` (or `docs/`) containing all HTML/CSS/JS/assets required for deployment.
   - If no JavaScript build step is required, `build` MAY be a no-op that copies sources into `dist/`.

4. Hosting & Deployment (MUST)
   - The project MUST document a supported deployment target (example: GitHub Pages, Netlify, Vercel) and the publish directory name.
   - Automated deployment (CI) is RECOMMENDED. If present, the CI workflow MUST use the `build` script and publish the `dist/` (or `docs/`) directory.

5. Validation & Quality Gates (MUST)
   - A minimal CI check MUST validate that `build` succeeds and that `dist/` contains `index.html`.
   - The repository SHOULD include an automated HTML validator step and a Lighthouse smoke check (optional for very small sites). Failures that block deploy SHOULD be limited to build errors and missing `index.html` in `dist/`.

6. Versioning & Amendments (SHOULD)
   - This constitution follows semantic versioning for governance only (`MAJOR.MINOR.PATCH`).
   - Ratification and amendments MUST include `RATIFICATION_DATE` and `LAST_AMENDED_DATE` in ISO `YYYY-MM-DD` format.
   - Minor wording fixes and clarifications SHOULD be a patch bump; adding a new principle SHOULD be a minor bump.

## Required File Checklist (quick)

- `index.html` — entry file (MUST)
- `styles.css` or `styles/` — (MUST)
- `assets/` — (MUST)
- `package.json` with `dev` and `build` scripts (MUST if Node-based)
- `dist/` or `docs/` — produced by `build` (MUST for deployments)
- `LICENSE` (MUST)

## Minimal Example `package.json` scripts (informational)

Use these in projects that use npm/node tooling. They are recommendations, not enforced lines of code:

```
{
  "scripts": {
    "dev": "npx http-server . -p 8080",
    "build": "mkdir -p dist && cp -R index.html styles assets dist/"
  }
}
```

## Minimal CI guidance (informational)

- CI MUST run `npm ci` (if Node used) then `npm run build` and verify `dist/index.html` exists.
- CI SHOULD run an HTML validator and a basic Lighthouse smoke test where practical.

## Governance

- Amendments: Contributors MAY propose amendments by opening a PR that updates this file and documents the rationale. The PR SHOULD include the intended `CONSTITUTION_VERSION` bump and the `LAST_AMENDED_DATE` set to the merge date.
- Approval: A single maintainer merge is acceptable for most small template projects. Larger projects MUST document any additional sign-off process separately.

## Minimal Compliance Tests (human-check or CI)

1. `build` completes without error.
2. `dist/index.html` (or publish dir) exists after build.
3. `index.html` contains `lang` and `meta viewport`.
4. Basic keyboard navigation works on the homepage.

---

Suggested commit message: `docs: add minimal static web app constitution (v0.1.0)`
# [PROJECT_NAME] Constitution
<!-- Example: Spec Constitution, TaskFlow Constitution, etc. -->

## Core Principles

### [PRINCIPLE_1_NAME]
<!-- Example: I. Library-First -->
[PRINCIPLE_1_DESCRIPTION]
<!-- Example: Every feature starts as a standalone library; Libraries must be self-contained, independently testable, documented; Clear purpose required - no organizational-only libraries -->

### [PRINCIPLE_2_NAME]
<!-- Example: II. CLI Interface -->
[PRINCIPLE_2_DESCRIPTION]
<!-- Example: Every library exposes functionality via CLI; Text in/out protocol: stdin/args → stdout, errors → stderr; Support JSON + human-readable formats -->

### [PRINCIPLE_3_NAME]
<!-- Example: III. Test-First (NON-NEGOTIABLE) -->
[PRINCIPLE_3_DESCRIPTION]
<!-- Example: TDD mandatory: Tests written → User approved → Tests fail → Then implement; Red-Green-Refactor cycle strictly enforced -->

### [PRINCIPLE_4_NAME]
<!-- Example: IV. Integration Testing -->
[PRINCIPLE_4_DESCRIPTION]
<!-- Example: Focus areas requiring integration tests: New library contract tests, Contract changes, Inter-service communication, Shared schemas -->

### [PRINCIPLE_5_NAME]
<!-- Example: V. Observability, VI. Versioning & Breaking Changes, VII. Simplicity -->
[PRINCIPLE_5_DESCRIPTION]
<!-- Example: Text I/O ensures debuggability; Structured logging required; Or: MAJOR.MINOR.BUILD format; Or: Start simple, YAGNI principles -->

## [SECTION_2_NAME]
<!-- Example: Additional Constraints, Security Requirements, Performance Standards, etc. -->

[SECTION_2_CONTENT]
<!-- Example: Technology stack requirements, compliance standards, deployment policies, etc. -->

## [SECTION_3_NAME]
<!-- Example: Development Workflow, Review Process, Quality Gates, etc. -->

[SECTION_3_CONTENT]
<!-- Example: Code review requirements, testing gates, deployment approval process, etc. -->

## Governance
<!-- Example: Constitution supersedes all other practices; Amendments require documentation, approval, migration plan -->

[GOVERNANCE_RULES]
<!-- Example: All PRs/reviews must verify compliance; Complexity must be justified; Use [GUIDANCE_FILE] for runtime development guidance -->

**Version**: [CONSTITUTION_VERSION] | **Ratified**: [RATIFICATION_DATE] | **Last Amended**: [LAST_AMENDED_DATE]
<!-- Example: Version: 2.1.1 | Ratified: 2025-06-13 | Last Amended: 2025-07-16 -->