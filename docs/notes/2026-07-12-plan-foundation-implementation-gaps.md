# Plan: Foundation Implementation Gaps

## Copyright

(c) Copyright 2026 onwards Warwick Molloy.
Contribution to this project is supported and contributors will be recognised.
Created by Warwick Molloy July 2026.

## Overview

This note records gaps and open questions identified while assessing readiness to
start foundation code for [Feature 1](../features/feature-1-basic-editing.md).
It complements — and does not repeat — the
[remaining questions plan note](./2026-03-23-plan-remaining-questions.md),
which already covers editor model, GFM, Mermaid, Git depth, workspace loading,
auto-save, auto-update, and keyboard shortcuts.

None of the items below block Phases 1–2 of the
[foundation plan note](./2026-07-12-plan-project-foundation.md) (toolchain shell
and IPC skeleton). They should be resolved or assigned sensible defaults before
or during Phases 3–5 (explorer, editor, preview).

## 1. Feature scope

### Zettelkasten and knowledge management

[Feature 1](../features/feature-1-basic-editing.md) lists a fourth UI component:
a Zettelkasten-based knowledge store in a configured user directory. The
foundation plan treats this as follow-on work because Feature 1 acceptance
criteria focus on working-directory editing only.

- Is Zettelkasten in scope for Feature 1, or a separate feature?
- If in scope, is the knowledge store directory the same as the working
  directory, or a separate configured path?
- How does Zettelkasten relate to the file explorer — same tree, a tab, or a
  separate view?

**Status:** Open — scope ambiguity. Does not block Phase 1–2.

**Suggested default if unresolved:** Defer Zettelkasten to a follow-on feature;
build explorer, editor, and preview only for Feature 1.

## 2. File explorer behaviour

The March note defers workspace loading (directory dialog vs recent projects) but
does not specify explorer presentation details.

### Tree view vs flat list

- Should the explorer show a hierarchical tree of folders and files, or a flat
  filtered list of markdown files?

**Status:** Open.

**Suggested default:** Tree view of the working directory.

### Dotfiles and hidden directories

- Should `.git`, `.cursor`, and other dot-directories appear in the explorer?
- Should dotfiles be hidden by default with an option to show them?

**Status:** Open — related to but narrower than the March note's Git status
question (which is about modified-file highlighting, not visibility).

**Suggested default:** Hide dot-directories (including `.git`) by default; do
not modify anything inside `.git`.

### Non-markdown files

- Should the explorer show only `.md` files, or all files with markdown
  highlighted or filtered?

**Status:** Open.

**Suggested default:** Show all files; open only `.md` in the editor for
Feature 1.

## 3. File create and edit workflow

The March note defers auto-save but not the create/save interaction model.

### New file UX

- How does the user name a new file — inline prompt, dialog, or untitled buffer
  saved on first save?
- Should `.md` be appended automatically if the user omits the extension?
- Can new files be created in subdirectories, or only at the working-directory
  root?

**Status:** Open.

**Suggested default:** Dialog prompt for filename; append `.md` if missing;
create at working-directory root for Feature 1.

### Unsaved changes

- Should the app warn before switching to another file or closing with unsaved
  changes?
- Is a dirty-state indicator needed in the UI (e.g. dot on tab or title bar)?

**Status:** Open.

**Suggested default:** Warn on navigation away from unsaved content; show a
simple unsaved indicator. Can land in Phase 4.

### Save behaviour

- Manual save only for Feature 1 (consistent with deferred auto-save in the
  March note), but is Ctrl+S / Cmd+S required at launch?

**Status:** Open — March note defers the full shortcut map but not whether
save must work from day one.

**Suggested default:** Implement Ctrl+S / Cmd+S in Phase 4 even if the full
shortcut list remains deferred.

## 4. Preview implementation

The March note defers GFM and Mermaid. Additional preview gaps not covered there:

### Markdown renderer library

- Which renderer should parse markdown in the preview pane — `marked`,
  `react-markdown`, `markdown-it`, or another?

**Status:** Open.

**Suggested default:** `react-markdown` in the renderer process; basic CommonMark
only until GFM is decided.

### Preview update timing

- Should preview update on every keystroke, on debounce, or only on save?

**Status:** Open.

**Suggested default:** Debounced update (e.g. 300 ms) on editor content change.

### Layout default

- Split-pane side-by-side vs editor-above-preview vs togglable — which is the
  default on first launch?

**Status:** Open — Feature 1 allows split or togglable but does not pick a
default.

**Suggested default:** Side-by-side split with a toolbar toggle to hide preview.

## 5. Toolchain and development experience

These gaps are not product questions but affect how foundation code is scaffolded.

### Bundler and project template

- electron-vite, Electron Forge, or a manual webpack/vite setup?

**Status:** Open — foundation plan suggests electron-vite.

**Suggested default:** electron-vite for Electron + React + TypeScript.

### Test runner

- Vitest, Jest, or another runner for unit and renderer tests?

**Status:** Open.

**Suggested default:** Vitest; unit-test main-process path confinement and IPC
contracts in Phase 2.

### Lint and format

- ESLint, Prettier, or neither at scaffold time?

**Status:** Open — not documented in [clean code](../clean-code.md).

**Suggested default:** Add ESLint and Prettier in Phase 1; align with TypeScript
and React conventions.

### Module format

- `package.json` currently sets `"type": "esm"` with `"main": "index.js"` but no
  application entry exists. Should the scaffold keep ESM throughout?

**Status:** Open.

**Suggested default:** ESM with electron-vite defaults; replace placeholder
`main` field with scaffold output paths.

### Dependency versions

- No pinned Electron, React, or MUI versions are documented.

**Status:** Open.

**Suggested default:** Use current stable at scaffold time; record chosen
versions in a coding note when foundation lands.

## 6. Security and filesystem

Not covered in the March note; called out in the foundation plan as a risk.

### Path traversal enforcement

- How strictly should main-process handlers reject paths outside the working
  directory — resolve and prefix-check only, or additional sandboxing?

**Status:** Open — implementation detail, but needs a documented rule.

**Suggested default:** Resolve to absolute path; reject unless path is equal to
or nested under the opened working directory.

### Symlinks

- Should symlinks pointing outside the working directory be followed, skipped,
  or shown but not followed?

**Status:** Open.

**Suggested default:** Do not follow symlinks that resolve outside the working
directory.

## Summary

| Gap | Blocks foundation? | Suggested phase to decide |
|-----|-------------------|---------------------------|
| Zettelkasten scope | No | Before Phase 3 |
| Explorer tree vs list | No | Phase 3 |
| Dotfile visibility | No | Phase 3 |
| Non-markdown files in explorer | No | Phase 3 |
| New file UX | No | Phase 4 |
| Unsaved changes warning | No | Phase 4 |
| Save shortcut at launch | No | Phase 4 |
| Markdown renderer choice | No | Phase 5 |
| Preview update timing | No | Phase 5 |
| Preview layout default | No | Phase 5 |
| Bundler / test / lint tooling | No | Phase 1 |
| ESM and dependency versions | No | Phase 1 |
| Path traversal and symlinks | No | Phase 2 |

## References

- [Remaining questions plan note](./2026-03-23-plan-remaining-questions.md)
- [Project foundation plan note](./2026-07-12-plan-project-foundation.md)
- [Feature 1: Basic Editing](../features/feature-1-basic-editing.md)
- [Project context](../project-context.md)
- [Clean code](../clean-code.md)
