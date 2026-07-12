# Feature 1: Basic Editing

## Copyright

(c) Copyright 2026 onwards Warwick Molloy.
Contribution to this project is supported and contributors will be recognised.
Created by Warwick Molloy Feb 2026.

## Overview

The editor should allow basic markdown file management and editing in a work directory.
Its actions should be limited to that work directory by default and within any subdirectory.

This feature implements the product requirements in
[project context](../project-context.md#requirements). It addresses several open
questions from the
[remaining questions plan note](../notes/2026-03-23-plan-remaining-questions.md);
see the Resolved and deferred questions section below.

## Use cases

1. A business user opens an existing folder of markdown files and selects a file
   to edit from a file explorer within the application.

2. A business user creates a new markdown file in the working directory, writes
   content in the editor, and saves the file to disk.

3. A business user edits markdown in one pane and sees a live preview of the
   rendered output in an adjacent or togglable preview pane.

4. A business user works only within the chosen working directory; the
   application does not modify files outside that directory by default.

## Acceptance criteria

1. The user can open a working directory and see its markdown files in a file
   explorer (tree view or list).

2. The user can create a new markdown file in the working directory and see it
   appear in the file explorer.

3. The user can open, edit, and save an existing markdown file; changes persist
   to disk on save.

4. The editor provides a split-pane or togglable preview of rendered markdown
   alongside the raw editor content.

5. All file operations are confined to the selected working directory and its
   subdirectories by default.

6. The application runs as a self-contained desktop client with no backend or
   server required.

## Resolved and deferred questions

Questions from the
[remaining questions plan note](../notes/2026-03-23-plan-remaining-questions.md):

| Question | Status | Resolution |
|----------|--------|------------|
| WYSIWYG vs split-pane | Resolved | Split-pane or togglable preview (not WYSIWYG) |
| Editor component (Monaco vs CodeMirror) | Deferred | Text area or dedicated code editor component; library choice TBD |
| GFM support | Deferred | Not specified in this feature |
| Mermaid in preview | Deferred | Not specified in this feature |
| Git folder handling vs file status | Deferred | See project context: Git-managed directory, do not obstruct Git |
| In-app Git operations | Deferred | Not in scope for feature 1 |
| Workspace loading / recent projects | Deferred | Working directory selection required; recent projects TBD |
| Auto-save | Deferred | Not specified in this feature |
| Auto-update | Deferred | ASAR packaging planned; updater mechanism TBD |
| Keyboard shortcuts | Deferred | Not specified in this feature |

## Technical Acceptance Criteria

### Application Framework: Electron

The editor will be built using Electron to provide a native desktop experience while leveraging web technologies.
This is important because it will enable the application to use web visualisation features for Mermaid diagrams.

#### Accessibility

- Electron automatically enables accessibility features when assistive technology (like JAWS or VoiceOver) is detected.
- Use `app.setAccessibilitySupportEnabled(enabled)` to allow users to manually toggle accessibility features in preferences.
- Ensure all UI elements follow standard web accessibility (ARIA) best practices, as Electron's accessibility concerns mirror those of web applications.

#### Distribution and Packaging

- Use ASAR archives to bundle the application's source code. This mitigates issues with long path names on Windows, speeds up `require` calls, and provides a level of source code concealment.
- Note that ASAR archives are read-only; any files that need to be modified at runtime (like user settings or the markdown working directory) must be stored outside the ASAR archive (e.g., in `userData`).
- Use the `--unpack` flag for native modules (`.node` files) or binaries that require direct filesystem access to avoid overhead from temporary unpacking.

### User Interface: React and Material UI

The UI will be implemented using React for state management and Material UI (MUI) for a clean, professional design.

#### Design System

Use Material Design via the `@mui/material` library. This ensures a "beautiful by default" look with high standards for form and function.

#### Components

- File Explorer: Use a tree view or list component to navigate the working directory.
- Editor Pane: A text area or dedicated code editor component with Material UI styling.
- Preview Pane: A side-by-side or togglable live preview of the rendered Markdown.
- Knowledge Management: Zettelkasten based knowledge store in a configured user directory.

#### Customization

Leverage MUI's ThemeProvider to allow for future theme adjustments (e.g., Dark Mode) to improve the user experience for long writing sessions.
