# Feature 1: Basic Editing

(c) Copyright 2025-2026 Warwick Molloy.
Contribution to this project is supported and contributors will be recognised.
Created by Warwick Molloy Feb 2026.

## Overview

The editor should allow basic markdown file management and editing in a work directory.
Its actions should be limited to that work directory by default and within any subdirectory.

## Technical Implementation Suggestions

### Application Framework: Electron
The editor will be built using Electron to provide a native desktop experience while leveraging web technologies.

- **Accessibility**:
    - Electron automatically enables accessibility features when assistive technology (like JAWS or VoiceOver) is detected.
    - Use `app.setAccessibilitySupportEnabled(enabled)` to allow users to manually toggle accessibility features in preferences.
    - Ensure all UI elements follow standard web accessibility (ARIA) best practices, as Electron's accessibility concerns mirror those of web applications.

- **Distribution & Packaging**:
    - Use **ASAR archives** to bundle the application's source code. This mitigates issues with long path names on Windows, speeds up `require` calls, and provides a level of source code concealment.
    - Note that ASAR archives are read-only; any files that need to be modified at runtime (like user settings or the markdown working directory) must be stored outside the ASAR archive (e.g., in `userData`).
    - Use the `--unpack` flag for native modules (`.node` files) or binaries that require direct filesystem access to avoid overhead from temporary unpacking.

### User Interface: React & Material UI
The UI will be implemented using React for state management and Material UI (MUI) for a clean, professional design.

- **Design System**: Use Material Design via the `@mui/material` library. This ensures a "beautiful by default" look with high standards for form and function.
- **Components**:
    - **File Explorer**: Use a tree view or list component to navigate the working directory.
    - **Editor Pane**: A text area or dedicated code editor component with Material UI styling.
    - **Preview Pane**: A side-by-side or togglable live preview of the rendered Markdown.
- **Customization**: Leverage MUI's ThemeProvider to allow for future theme adjustments (e.g., Dark Mode) to improve the user experience for long writing sessions.


