# Agent Guidance (AGENTS.md)

This document provides essential context and instructions for AI agents working on this project.

## Project Vision
The goal is to build a simple, clean Markdown editor for business users that enables them to prepare context and documentation for AI agents to turn into code. It should be Git-compatible but user-friendly.

## Coding Standards (Clean Code)
- **Small Files:** Aim for 100-300 lines per file.
- **Small Functions:** Break down functions longer than 50 lines.
- **SOLID Principles:** Favor composition over inheritance and interfaces over concrete classes.
- **Self-Documenting:** Use meaningful names and JSDoc (`/** ... */`) for classes, interfaces, and functions.
- **TypeScript Imports:** Add an empty line after multi-line import blocks.
- **Tests:** Prefer many small test files over few large ones (max 400-800 lines per file).

## Documentation Standards
- **Readability:** Markdown must be readable as a plain text file.
- **Spacing:** Use empty lines before and after headings and between paragraphs.
- **Headings:** Use H1-H4. Use H1 for new sections. Prefer headings over bold text for emphasis.
- **Mermaid:** Use Mermaid for diagrams where helpful.
- **Long Content:** Prefer H3/H4 headings with paragraphs over tables for long-form descriptions.

## File Naming Conventions
- **Notes:** `docs/notes/{YYYY-MM-DD}-{kind}-{name}.md` (Kinds: `plan`, `coding`, `bug`, `todo`, `concern`, `test`, `other`)
- **Release Notes:** `docs/release-notes/{semver}-Release-{date}.md`
- **Stories:** `docs/stories/{epic|story}-{feature-name}-{component}-{description}.md`
- **Bugs:** `docs/notes/{YYYY-MM-DD-id}-bug-{short-description}.md`
