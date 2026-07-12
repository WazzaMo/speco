# Agent Guidance (AGENTS.md)

This document is the entry point for AI agents working on Speco. It links to
the authoritative convention docs rather than duplicating them.

## Project Vision

Speco is a research project to use markdown spec files as input to AI agents
for safe and auditable AI-accelerated development. The goal is a simple, clean
Markdown editor for business users that enables them to prepare context and
spec documentation for AI agents to turn into code. It should be Git-compatible
but user-friendly.

See [project context](./docs/project-context.md) for product requirements and
technical direction.

## Coding Standards

Follow [clean code](./docs/clean-code.md) for file size, SOLID principles,
TypeScript import style, JSDoc, and test organisation.

## Documentation Standards

Follow [doc guide](./docs/doc-guide.md) for markdown formatting, spacing,
headings, Mermaid usage, and file naming conventions.

## File Naming Conventions

See [doc guide](./docs/doc-guide.md) for full rules. Summary:

- **Notes:** `docs/notes/{YYYY-MM-DD}-{kind}-{name}.md` (kinds: `plan`, `coding`, `bug`, `todo`, `concern`, `test`, `other`)
- **Features:** `docs/features/feature-{n}-{short-name}.md`
- **Release notes:** `docs/release-notes/{semver}-Release-{date}.md` (e.g. `1.0.0-Release-2026-07-12.md`)
- **Stories:** `docs/stories/{epic|story}-{feature-name}-{component}-{description}.md` (e.g. `docs/stories/story-basic-editing-file-explorer-tree-view.md`)
- **Bugs:** `docs/notes/{YYYY-MM-DD}-bug-{short-description}.md`
