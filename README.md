# Speco

(c) Copyright 2026 onwards Warwick Molloy

A research project to use markdown spec files as input to AI agents
for safe and auditable AI-accelerated development.

## Markdown authoring Tool

Not everyone writes markdown in their sleep. This tool is for those people who need to write
specs and context documentation that will be used with AI agents for active development.

This project is now licensed under Apache License V2.

See the `docs/` directory for internal conventions regarding [clean code](./docs/clean-code.md),
[internal docs](./docs/doc-guide.md), [project context](./docs/project-context.md),
[agent guidance](./AGENTS.md), [notes](./docs/notes/), and [features](./docs/features/).

## Development

Prerequisites: Node.js 24.x (see `.node-version`).

```bash
npm install
npm run dev
```

Other commands:

```bash
npm run build    # compile main, preload, and renderer to out/
npm run test     # run unit tests (Vitest)
npm run lint     # run ESLint
npm run dist     # build installable packages with electron-builder (ASAR enabled)
```

The application source lives under `src/`:

- `src/main/` — Electron main process and filesystem IPC
- `src/preload/` — secure bridge exposed to the renderer
- `src/renderer/` — React + Material UI interface
- `src/shared/` — shared types and IPC channel names

## Watch this space

The tool will be written as a cross-platform document editor.

# History

The original hypothesis was that Markdown could be used as a spec source and might need an MCP server
to feed the specs markdown to the AI agent. This became unnecessary quickly as AI agents started to slurp
up markdown readily and greedily, looking for context.

The original MCP server was licensed under MIT.
