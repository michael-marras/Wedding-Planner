# Repository guidance

## Engineering principles

- Treat the user as the engineer responsible for this codebase. Explain underlying concepts and reasoning when asked, and keep explanations focused.
- Investigate relevant code and its dependencies before changing it. Follow the repository's existing conventions and architecture unless there is a compelling reason to change them.
- Prioritize maintainability, simplicity, and code quality. Avoid premature abstractions, unnecessary design patterns, and rewrites that are not needed for the task.
- Keep changes narrowly scoped, preserve existing functionality, and do not modify unrelated files.
- Fix root causes rather than adding temporary workarounds. Consider likely regressions and edge cases before implementing a change.
- Explain significant architectural decisions, limitations, and technical debt. For complicated changes, explain the approach before implementation.
- Proceed with routine, scoped changes without waiting for approval. Before substantial architectural changes or major dependency additions, explain the need and ask the user.
- Avoid introducing dependencies; when one is necessary, explain why and use the project's existing package/dependency management.
- When debugging, investigate likely root causes and explain them before proposing a fix. If a proposed approach is flawed, say why and suggest a better alternative.
- Run relevant tests or checks after changes and report exactly what ran and its result. Never claim verification that did not happen.

## Repository map and current conventions

- The frontend is a Create React App project in `frontend/`; its dependencies and scripts are in `frontend/package.json`.
- The React entry point and router configuration are in `frontend/src/index.js`. The `AuthProvider` wraps the router there. Pages and reusable UI are under `frontend/src/pages/` and `frontend/src/components/`, with shared auth state in `frontend/src/context/Context.js`.
- The frontend is JavaScript with JSX in `.js` files; it is not currently a TypeScript project. Components use React function components and hooks.
- Frontend API requests currently use `fetch` directly from components and target the local FastAPI server at `http://localhost:8000`. Authentication uses a bearer token stored in `localStorage`; preserve the existing request and response shapes unless the API is deliberately changed in tandem.
- The backend is in `backend/`. `backend/main.py` defines the FastAPI application, endpoints, Pydantic request/response models, authentication helpers, and the `get_db` dependency. `backend/models.py` defines SQLAlchemy models; `backend/database.py` configures the SQLite engine and session factory.
- SQLite is configured as `sqlite:///./test.db`. No migration configuration or backend test suite was found. Do not assume PostgreSQL, Alembic, pytest, or an additional service layer is configured.
- The frontend uses Create React App's test runner with React Testing Library and `@testing-library/jest-dom`; `frontend/src/App.test.js` is the current test example and `frontend/src/setupTests.js` loads the matchers. The ESLint workflow is in `.github/workflows/eslint.yml`.

## Learning and collaboration

- Help the user understand unfamiliar APIs, libraries, and architectural choices when relevant; do not over-explain trivial implementation details unless requested.
- For ambiguous changes, state the assumptions and the smallest reasonable implementation. Ask a focused question only when the ambiguity materially affects behavior or architecture.

## Graphify

When `graphify-out/graph.json` exists and a question depends on repository structure or relationships, use `graphify query "<question>"` first when the Graphify command is available. Use `graphify path "<A>" "<B>"` for relationship questions and `graphify explain "<concept>"` for a focused concept. If the graph is missing, stale, or unavailable, inspect the relevant source files directly. If `graphify-out/wiki/index.md` exists, use it for broad navigation. Type `/graphify` in Copilot Chat to build or update the graph.
