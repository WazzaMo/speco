# Project Context

## Copyright

(c) Copyright 2026 onwards Warwick Molloy.
Contribution to this project is supported and contributors will be recognised.
Created by Warwick Molloy Feb 2026.

# Overview

**Speco** is a research project to use markdown spec files as input to AI agents
for safe and auditable AI-accelerated development. The tool will be a
cross-platform document editor for people who need to write specs and context
documentation without living in raw markdown.

The project should be convenient for business users, unfamiliar with Markdown,
to use for the authoring and preparation of context, product docs, feature
descriptions, spec files, and other documentation that software engineers can
use with AI agents to turn into magnificent code.

The goals of this tool are to support document writing, spec authoring, and
note taking. See [internal docs](./doc-guide.md) for formatting conventions
and [clean code](./clean-code.md) for coding expectations.

The editor, which is a client application that can edit markdown without any
other backend or server required, should run on all platforms. The Electron
JavaScript framework is a good place to start for this. TypeScript will be
the development environment.

## User Experience

Being an end-user application, this should be clean and simple.
Let's start with material design and go from there.

# Requirements

## Product

The client application should be a self-contained editor with preview
of the document with its formatting. It should allow the user to start
a new file, that's file creation, see the file appear on the working
directory, and then populate the file with formatted content.

It should let the user work with a working directory that's managed
by Git but not get in git's way. This means the user can open an existing
markdown file, make edits and save it again.

## Organisation of information

The idea of the [Zettelkasten](https://zettelkasten.de/introduction/) is described
as a method for managing many short notes about facts or ideas that are organised
in a manner for quickly finding and using knowledge and ideas.

The zettelkasten can be used to manage information and can be edited with this
note taking tool.
