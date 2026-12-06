# Graph Report - wedding_planner_react_app  (2026-11-30)

## Corpus Check
- 37 files · ~7,727 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 258 nodes · 407 edges · 15 communities (11 shown, 4 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `32f0197c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- main.py
- package.json
- HomePage.js
- Header.js
- eslint
- Repository guidance
- manifest.json
- Wedding-Planner
- Context.js
- react
- scripts
- python.instructions.md
- react.instructions.md
- sqlite.instructions.md
- testing.instructions.md

## God Nodes (most connected - your core abstractions)
1. `react` - 13 edges
2. `Header()` - 13 edges
3. `HomePage()` - 13 edges
4. `useAuth()` - 11 edges
5. `User` - 10 edges
6. `react-router` - 9 edges
7. `steps` - 7 edges
8. `add_invite()` - 7 edges
9. `register_user()` - 6 edges
10. `login_for_access_token()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `FastAPI` --references--> `get_current_user()`  [INFERRED]
  .github/instructions/fastapi.instructions.md → backend/main.py
- `Repository map and current conventions` --references--> `AuthProvider()`  [INFERRED]
  .github/copilot-instructions.md → frontend/src/context/Context.js
- `Repository map and current conventions` --references--> `get_db()`  [INFERRED]
  .github/copilot-instructions.md → backend/main.py
- `FastAPI` --references--> `get_db()`  [INFERRED]
  .github/instructions/fastapi.instructions.md → backend/main.py
- `SQLAlchemy` --references--> `get_db()`  [INFERRED]
  .github/instructions/sqlalchemy.instructions.md → backend/main.py

## Import Cycles
- None detected.

## Communities (15 total, 4 thin omitted)

### Community 0 - "main.py"
Cohesion: 0.10
Nodes (21): add_invite(), authenticate_user(), BudgetUpdate, create_access_token(), create_invite(), create_user(), get_current_user(), get_user_by_username() (+13 more)

### Community 1 - "package.json"
Cohesion: 0.06
Nodes (39): browserslist, development, production, dependencies, chart.js@^4.6.1, @daypilot/daypilot-lite-react@^6.3.0, konva@^10.12.0, react@^19.3.0 (+31 more)

### Community 2 - "HomePage.js"
Cohesion: 0.11
Nodes (9): App(), BudgetWheel(), Dashboard(), Widget(), InviteList(), InviteListItem(), Playlist(), StaffSchedule() (+1 more)

### Community 3 - "Header.js"
Cohesion: 0.11
Nodes (10): react-router@^8.4.0, CreateAccount(), DropdownItem(), DropdownMenu(), Header(), Navbar(), NavItem(), HomeButton() (+2 more)

### Community 4 - "eslint"
Cohesion: 0.08
Nodes (25): SARIF_ESLINT_IGNORE_SUPPRESSED, name, permissions, runs-on, steps, jobs, eslint, name (+17 more)

### Community 5 - "Repository guidance"
Cohesion: 0.18
Nodes (8): get_db(), Engineering principles, Graphify, Learning and collaboration, Repository guidance, Repository map and current conventions, FastAPI, SQLAlchemy

### Community 6 - "manifest.json"
Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

### Community 7 - "Wedding-Planner"
Cohesion: 0.29
Nodes (6): Architecture, Free to use easy to learn dashboard for wedding planning, Project Status, Technologies Used, Wedding-Planner, Wire Frames

### Community 8 - "Context.js"
Cohesion: 0.07
Nodes (15): Login(), BudgetEditOptions(), InviteListEditOptions(), AuthContext, AuthProvider(), login(), updateInvites(), dummyInvites (+7 more)

### Community 9 - "react"
Cohesion: 0.33
Nodes (6): newId(), PALETTE, SeatingChart(), SeatingItem(), SIZES, react

### Community 10 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, eject, start, test

## Knowledge Gaps
- **2 isolated node(s):** `react-app`, `react-app/jest`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 120 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AuthProvider()` connect `Context.js` to `Repository guidance`?**
  _High betweenness centrality (0.261) - this node is a cross-community bridge._
- **What connects `react-app`, `react-app/jest` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `main.py` be split into smaller, more focused modules?**
  _Cohesion score 0.09745293466223699 - nodes in this community are weakly interconnected._
- **Why does `Repository map and current conventions` connect `Repository guidance` to `Context.js`?**
  _High betweenness centrality (0.257) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06463414634146342 - nodes in this community are weakly interconnected._
- **Why does `get_db()` connect `Repository guidance` to `main.py`?**
  _High betweenness centrality (0.234) - this node is a cross-community bridge._
- **Should `HomePage.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10837438423645321 - nodes in this community are weakly interconnected._