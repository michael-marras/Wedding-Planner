# Graph Report - wedding_planner_react_app  (2026-11-26)

## Corpus Check
- 26 files · ~4,748 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 227 nodes · 358 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7380e38b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- main.py
- package.json
- HomePage.js
- Header.js
- eslint
- copilot-instructions.md
- manifest.json
- Wedding-Planner
- Context.js

## God Nodes (most connected - your core abstractions)
1. `Header()` - 13 edges
2. `useAuth()` - 11 edges
3. `react` - 11 edges
4. `HomePage()` - 10 edges
5. `User` - 10 edges
6. `react-router` - 9 edges
7. `add_invite()` - 7 edges
8. `steps` - 7 edges
9. `Invite` - 6 edges
10. `login_for_access_token()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `HomePage()` --calls--> `Header()`  [EXTRACTED]
  frontend/src/pages/HomePage.js → frontend/src/components/Header.js
- `LoginPage()` --calls--> `Header()`  [EXTRACTED]
  frontend/src/pages/LoginPage.js → frontend/src/components/Header.js
- `Login()` --calls--> `useAuth()`  [EXTRACTED]
  frontend/src/components/Login.js → frontend/src/context/Context.js
- `BudgetEditOptions()` --calls--> `login()`  [EXTRACTED]
  frontend/src/components/WidgetEditOptions.js → frontend/src/context/Context.js
- `InviteListEditOptions()` --calls--> `updateInvites()`  [EXTRACTED]
  frontend/src/components/WidgetEditOptions.js → frontend/src/context/Context.js

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "main.py"
Cohesion: 0.09
Nodes (21): add_invite(), authenticate_user(), BudgetUpdate, create_access_token(), create_invite(), create_user(), get_current_user(), get_user_by_username() (+13 more)

### Community 1 - "package.json"
Cohesion: 0.07
Nodes (34): browserslist, development, production, dependencies, chart.js@^4.6.1, react-chartjs-2@^5.3.1, react-dom@^19.3.0, react-scripts@5.0.1 (+26 more)

### Community 2 - "HomePage.js"
Cohesion: 0.09
Nodes (10): App(), BudgetWheel(), Dashboard(), Widget(), InviteList(), InviteListItem(), BudgetEditOptions(), InviteListEditOptions() (+2 more)

### Community 3 - "Header.js"
Cohesion: 0.09
Nodes (11): react-router@^8.4.0, CreateAccount(), DropdownItem(), DropdownMenu(), Header(), Navbar(), NavItem(), HomeButton() (+3 more)

### Community 4 - "eslint"
Cohesion: 0.08
Nodes (25): SARIF_ESLINT_IGNORE_SUPPRESSED, name, permissions, runs-on, steps, jobs, eslint, name (+17 more)

### Community 6 - "manifest.json"
Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

### Community 7 - "Wedding-Planner"
Cohesion: 0.29
Nodes (6): Architecture, Free to use easy to learn dashboard for wedding planning, Project Status, Technologies Used, Wedding-Planner, Wire Frames

### Community 8 - "Context.js"
Cohesion: 0.07
Nodes (13): react@^19.3.0, Login(), AuthContext, AuthProvider(), login(), updateInvites(), dummyInvites, dummyUser (+5 more)

## Knowledge Gaps
- **2 isolated node(s):** `react-app`, `react-app/jest`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 112 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Context.js` to `package.json`, `HomePage.js`, `Header.js`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **What connects `react-app`, `react-app/jest` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `main.py` be split into smaller, more focused modules?**
  _Cohesion score 0.09408033826638477 - nodes in this community are weakly interconnected._
- **Why does `react-router` connect `Header.js` to `Context.js`, `package.json`, `HomePage.js`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06984126984126984 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `package.json` to `Context.js`, `Header.js`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `HomePage.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08571428571428572 - nodes in this community are weakly interconnected._