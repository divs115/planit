# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Planit** is a Kanban-style project management React app. The UI (see `planit_mockup.png`) shows:
- A top nav with "All Boards", "Calendar", "Settings", and "New Board" actions
- A board view displaying the current board name
- "Stacks" (columns) — e.g., TODO, Done — each with a `+` button to add cards
- A "New Stack" button to add columns
- Cards within each stack

The project is currently in the design phase — no source code exists yet.

## Commands

> Update this section once the project is scaffolded.

Typical React (Vite) commands:
```bash
npm install        # install dependencies
npm run dev        # start dev server
npm run build      # production build
npm run lint       # lint
npm run test       # run tests
```

## Architecture

> Update this section as the codebase grows.

Planned data model:
- **Board**: has a name and contains multiple Stacks
- **Stack**: a named column within a Board, contains ordered Cards
- **Card**: an item within a Stack

Key UI areas from the mockup:
- `Navbar` — board switcher, calendar, settings, new board button
- `BoardView` — renders the active board's stacks side by side
- `Stack` — column component with header (name + add-card button) and scrollable card list
- `Card` — individual task card
