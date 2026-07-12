# Plan: Resolving Remaining Questions

## Copyright

(c) Copyright 2026 onwards Warwick Molloy.
Contribution to this project is supported and contributors will be recognised.
Created by Warwick Molloy March 2026.

## Overview

This note captures the remaining technical and functional questions identified during the initial planning phase for the Electron-based Markdown editor. These should be addressed in subsequent planning sessions.

See [Feature 1: Basic Editing](../features/feature-1-basic-editing.md) for the
feature that partially resolves these questions. That feature's Resolved and
deferred questions table tracks which items are closed and which remain open.

## 1. Editor Implementation

### Rich Text vs. Raw Markdown

- Should the editor be a "What You See Is What You Get" (WYSIWYG) experience (like Notion or Typora), or a split-pane view with raw Markdown on one side and a preview on the other?

**Status:** Resolved by [Feature 1](../features/feature-1-basic-editing.md) — split-pane or togglable preview, not WYSIWYG.

### Editor Component

- Will we use a professional code editor library like Monaco (VS Code's engine) or CodeMirror, or a lighter React-based text component?

**Status:** Deferred — Feature 1 allows a text area or dedicated code editor; library choice TBD.

## 2. Markdown Flavor & Extensions

### Supported Features

- Beyond basic Markdown, will we support GitHub Flavored Markdown (GFM)?

**Status:** Deferred.

### Mermaid Support

- The [doc-guide.md](../doc-guide.md) mentions Mermaid for diagrams. How should these be rendered in the preview pane?

**Status:** Deferred.

## 3. Git Integration Depth

### "Not Getting in Git's Way"

- Does this mean the app should simply ignore `.git` folders, or should it actively show file status (e.g., highlighting modified files in the file explorer)?

**Status:** Deferred — see [project context](../project-context.md#requirements) for intent.

### Git Operations

- Should the user be able to perform basic Git actions (Commit, Pull, Push) from within the editor, or is that strictly for external tools?

**Status:** Deferred — not in scope for Feature 1.

## 4. Project & File Management

### Workspace Loading

- How does a user select or "open" a working directory? Is there a concept of "Recent Projects"?

**Status:** Deferred — working directory selection required; recent projects TBD.

### Auto-save

- Should the editor support auto-saving to prevent data loss, or stick to manual saves to respect the Git workflow?

**Status:** Deferred.

## 5. Distribution & Updates

### Auto-Update

- Now that we've planned for ASAR distribution, is there a plan for an auto-update mechanism (e.g., `electron-updater`) to keep business users on the latest version?

**Status:** Deferred — ASAR packaging planned in Feature 1; updater mechanism TBD.

## 6. Accessibility Priorities

### Keyboard Navigation

- For business users, keyboard shortcuts are critical. Do we have a list of prioritized shortcuts (e.g., Ctrl+S to save, Ctrl+B for bold)?

**Status:** Deferred.
