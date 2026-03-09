# Planit — Proof of Concept Spec

## Tech Stack

- **Frontend**: React (Vite), plain CSS
- **Backend**: Django + Django REST Framework
- **Database**: SQLite (default Django DB, sufficient for PoC)
- **Communication**: REST API (JSON)

---

## Layout

The page is a single full-viewport column divided into 4 rows:

| Row | Height | Description |
|-----|--------|-------------|
| 1 — Navbar | 16% | Logo, tabs, action button |
| 2 — Board Label | 3% | Current board name |
| 3 — Stack Bar | 16% | New Stack button |
| 4 — Board View | 65% | Horizontal scrollable stack list |

### Row 1 — Navbar (16% height, 100% width)

Three horizontal columns:

| Column | Width | Contents |
|--------|-------|----------|
| Left | 25% | Planit logo (image or styled text) |
| Center | 55% | Three tabs: **All Boards**, **Calendar**, **Settings** |
| Right | 20% | **New Board** button |

- The three center tabs are styled as clickable tab buttons.
- "New Board" is a distinct action button (accent color, e.g. coral/orange from mockup).

### Row 2 — Board Label (3% height)

- Centered text: `Current Board: <board_name>`
- Updates reactively when the active board changes.

### Row 3 — Stack Bar (16% height)

- Contains a single **New Stack** button, styled the same as "New Board".
- Clicking it creates a new empty Stack in the current board.

### Row 4 — Board View (65% height)

- Horizontally scrollable container (`overflow-x: auto`).
- Each child is a **Stack** card with fixed width.
  - Stack header: title (editable inline) + **+** button to add a Card.
  - Stack body: vertically scrollable list (`overflow-y: auto`) of **Cards**.
  - Each Card displays its title text.

---

## Data Model

### Board
| Field | Type | Notes |
|-------|------|-------|
| id | integer | PK, auto |
| name | string | Board display name |
| created_at | datetime | Auto |

### Stack
| Field | Type | Notes |
|-------|------|-------|
| id | integer | PK, auto |
| board | FK → Board | Cascade delete |
| title | string | Column name (e.g. "TODO", "Done") |
| order | integer | Display order within board |

### Card
| Field | Type | Notes |
|-------|------|-------|
| id | integer | PK, auto |
| stack | FK → Stack | Cascade delete |
| title | string | Card text content |
| order | integer | Display order within stack |

---

## API Endpoints

All endpoints are prefixed with `/api/`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/boards/` | List all boards |
| POST | `/boards/` | Create a board |
| GET | `/boards/<id>/` | Get a single board |
| DELETE | `/boards/<id>/` | Delete a board |
| GET | `/boards/<id>/stacks/` | List stacks for a board |
| POST | `/boards/<id>/stacks/` | Create a stack in a board |
| PATCH | `/stacks/<id>/` | Update stack title or order |
| DELETE | `/stacks/<id>/` | Delete a stack |
| GET | `/stacks/<id>/cards/` | List cards in a stack |
| POST | `/stacks/<id>/cards/` | Create a card in a stack |
| PATCH | `/cards/<id>/` | Update card title or order |
| DELETE | `/cards/<id>/` | Delete a card |

---

## Frontend Component Tree

```
App
├── Navbar                  (Row 1)
│   ├── Logo
│   ├── TabBar              ("All Boards" | "Calendar" | "Settings")
│   └── NewBoardButton
├── BoardLabel              (Row 2)
├── StackBar                (Row 3)
│   └── NewStackButton
└── BoardView               (Row 4)
    └── Stack[]
        ├── StackHeader     (title + add-card button)
        └── Card[]
```

### State (React)

- `boards[]` — list of all boards
- `activeBoard` — currently selected board object
- `stacks[]` — stacks belonging to `activeBoard`
- `cards{}` — map of `stackId → Card[]`

Fetched fresh from the API on board change. No external state library needed for PoC.

---

## Scope Boundaries (PoC Only)

These are intentionally excluded to keep scope small:

- **Calendar tab**: renders as a placeholder / empty view.
- **Settings tab**: renders as a placeholder / empty view.
- **Drag-and-drop**: cards and stacks are not draggable.
- **Authentication**: no user accounts or login.
- **Card detail view**: cards have only a title (no description, due date, etc.).
- **Inline editing**: stack/card titles are editable only at creation time via a simple input field.
