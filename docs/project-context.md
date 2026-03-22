# Project Context

## Copyright

(c) Copyright 2025-2026 Warwick Molloy.
Contribution to this project is supported and contributors will be recognised.
Created by Warwick Molloy Feb 2026.

# Overview

The project should be convenient for business users, unfamiliar with Markdown,
to use for the authoring and preparation of context, product docs, feature
descriptions and other documentation that software engineers, hungry and angry
can use AI agents to turn into magnificent code.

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


