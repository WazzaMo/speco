# Plan: Project Foundation for Feature 1

## Copyright

(c) Copyright 2026 onwards Warwick Molloy.
Contribution to this project is supported and contributors will be recognised.
Created by Warwick Molloy July 2026.

## Overview

This note describes how to start the application foundation for Speco so that
[Feature 1: Basic Editing](../features/feature-1-basic-editing.md) can be
implemented incrementally. The repository currently holds documentation and a
minimal `package.json` only — no application source, build tooling, or tests
exist yet.

The foundation should deliver a runnable Electron desktop shell with TypeScript,
React, and Material UI, plus clear module boundaries for the four Feature 1
concerns: working-directory management, file explorer, editor pane, and preview
pane.

See also [project context](../project-context.md#requirements) for product
requirements and [clean code](../clean-code.md) for coding structure expectations.

## Current state

| Area | Status |
|------|--------|
| Documentation | In place (`docs/`, `AGENTS.md`) |
| `package.json` | Placeholder; no dependencies or build scripts |
| `.node-version` | Node 24.14.0 specified |
| Application source | Not started |
| Test framework | Not started |

## Foundation goals

The foundation phase should produce:

1. A cross-platform Electron app that launches to an empty window with MUI theming.
2. A TypeScript project layout with separate main-process and renderer-process code.
3. IPC boundaries between UI and filesystem operations, keeping file access in the main process.
4. Stub UI regions for file explorer, editor, and preview — wired but not feature-complete.
5. Dev, build, and test scripts in `package.json`.
6. A `.gitignore` updated for Node, Electron, and build artefacts.

Foundation work should not block on deferred Feature 1 questions (GFM, Mermaid
rendering, Git status UI, auto-save, auto-update, or editor library choice).

## Recommended project layout

Follow [clean code](../clean-code.md): many small files (100–300 lines), meaningful
names, composition over large monoliths.

```text
speco/
  package.json
  tsconfig.json
  tsconfig.main.json
  electron.vite.config.ts   (or equivalent bundler config)
  src/
    main/                   # Electron main process
      index.ts              # App entry, window creation
      ipc/                  # IPC channel handlers
      fs/                   # Working-directory and file operations
    renderer/               # React UI
      index.tsx             # React entry
      App.tsx               # Root layout (explorer | editor | preview)
      components/           # MUI-based UI pieces
      hooks/                # Renderer-side state hooks
    shared/                 # Types and constants used by both processes
      types/
      ipc-channels.ts
  tests/
    main/
    renderer/
```

Main process owns all filesystem access. The renderer requests operations via
typed IPC channels. This supports Feature 1 acceptance criterion 5: confining
file operations to the selected working directory.

## Implementation phases

### Phase 1: Toolchain and empty shell

1. Add dependencies: `electron`, `react`, `react-dom`, `@mui/material`,
   `@emotion/react`, `@emotion/styled`, `typescript`, and a bundler
   (electron-vite is a reasonable starting point for Electron + React + TS).

2. Configure TypeScript for main and renderer with separate `tsconfig` files.

3. Create a minimal main process that opens one `BrowserWindow`.

4. Create a minimal renderer showing a Material UI `ThemeProvider` and a
   placeholder layout with three named regions: Explorer, Editor, Preview.

5. Add `package.json` scripts: `dev`, `build`, `test`, `lint` (lint optional
   in this phase but recommended early).

6. Extend `.gitignore` for `node_modules/`, `dist/`, `out/`, and OS artefacts.

**Exit criterion:** `npm run dev` launches the app on Linux, macOS, or Windows.

### Phase 2: Working directory and IPC

1. Define shared IPC channel names in `src/shared/ipc-channels.ts`.

2. Implement main-process modules for:
   - Opening a directory via native dialog (`dialog.showOpenDialog`).
   - Listing markdown files within the working directory tree.
   - Reading, writing, and creating `.md` files under that directory only.
   - Rejecting paths that escape the working directory (path normalisation check).

3. Expose IPC handlers that call these modules; no direct `fs` access from renderer.

4. Add a renderer hook (e.g. `useWorkingDirectory`) that wraps IPC calls.

**Exit criterion:** Main process can open a directory and list `.md` files; renderer
can request the list via IPC. Paths outside the working directory are rejected.

### Phase 3: File explorer UI

1. Build an MUI tree view or list showing files from the working directory.

2. Add an "Open folder" action (toolbar or menu) that triggers the directory dialog.

3. Highlight the currently selected file.

4. Refresh the explorer after file create or save.

**Exit criterion:** Feature 1 acceptance criteria 1 and 2 are partially met —
user can open a directory and see markdown files; create flow can follow in Phase 4.

### Phase 4: Editor and save

1. Add an editor pane. Start with a styled MUI `TextField` or textarea; defer
   Monaco/CodeMirror choice per Feature 1 deferred questions.

2. Load file content when the user selects a file in the explorer.

3. Implement manual save (menu item and Ctrl+S) via IPC write handler.

4. Implement "New file" — prompt for name, create under working directory,
   refresh explorer, open in editor.

**Exit criterion:** Feature 1 acceptance criteria 2 and 3 met — create, edit, save
with persistence to disk.

### Phase 5: Preview pane

1. Add a markdown rendering dependency (e.g. `marked` or `react-markdown`) in
   the renderer.

2. Render the current editor content in the preview pane on change (debounced).

3. Support split-pane layout by default with a toggle to hide preview.

**Exit criterion:** Feature 1 acceptance criteria 4 and 6 met — split or togglable
preview; self-contained desktop client.

### Phase 6: Packaging groundwork

1. Configure electron-builder (or equivalent) with ASAR packaging per Feature 1.

2. Ensure user data and working directories resolve outside the ASAR archive.

3. Document build commands in `README.md` (separate coding note when implemented).

Defer `electron-updater` to a later plan note.

## Architecture

```mermaid
flowchart LR
  subgraph renderer [Renderer Process]
    App[App layout]
    Explorer[FileExplorer]
    Editor[EditorPane]
    Preview[PreviewPane]
    Hooks[useWorkingDirectory]
  end

  subgraph main [Main Process]
    IPC[IPC handlers]
    FS[Filesystem module]
    Dialog[Directory dialog]
  end

  Explorer --> Hooks
  Editor --> Hooks
  Hooks -->|IPC| IPC
  IPC --> FS
  IPC --> Dialog
  FS -->|read write list| Disk[(Working directory)]
```

## Risks and concerns

1. **Editor library choice.** Starting with a plain textarea keeps the foundation
   simple. Migrating to Monaco or CodeMirror later should be isolated to the
   editor component only.

2. **Path traversal.** All main-process file paths must be resolved and verified
   to stay within the opened working directory before any read or write.

3. **Git coexistence.** The app should not modify `.git` contents. Hiding `.git`
   from the explorer is a reasonable default; Git status UI remains deferred.

4. **Zettelkasten scope.** Feature 1 lists knowledge management as a component,
   but the acceptance criteria focus on working-directory editing. Treat
   Zettelkasten as a follow-on feature unless explicitly pulled into Feature 1
   scope before implementation starts.

5. **Test strategy.** Add Vitest (or Jest) in Phase 1. Unit-test filesystem
   module path checks and IPC contracts early; defer full E2E until Phase 5.

## Out of scope for foundation

These items from Feature 1 and the
[remaining questions note](./2026-03-23-plan-remaining-questions.md) are
explicitly deferred:

- GFM and Mermaid rendering in preview
- Git status indicators and in-app Git operations
- Recent projects list
- Auto-save and auto-update
- Full keyboard shortcut map
- Zettelkasten knowledge store (unless scope is revised)

## Suggested first coding session

A single focused session should complete Phase 1 and the IPC skeleton of Phase 2:

1. Scaffold Electron + React + TypeScript + MUI with electron-vite.
2. Create `src/shared/ipc-channels.ts` and empty handler registrations.
3. Create `src/main/fs/working-directory.ts` with a path-confinement helper.
4. Verify the app launches and shows the three-pane placeholder layout.

Subsequent sessions can land Phases 3–5 against Feature 1 acceptance criteria in order.

## References

- [Feature 1: Basic Editing](../features/feature-1-basic-editing.md)
- [Project context](../project-context.md)
- [Clean code](../clean-code.md)
- [Remaining questions plan note](./2026-03-23-plan-remaining-questions.md)
