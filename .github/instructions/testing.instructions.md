---
applyTo: "frontend/src/**/*.test.js,frontend/src/setupTests.js,backend/**/test_*.py,backend/**/tests/**/*.py"
---

# Testing

- Add focused tests for behavior introduced or fixed, including relevant validation, error, and boundary cases. Include regression coverage when a bug is corrected.
- Frontend tests use the Create React App test runner, Jest, React Testing Library, and `@testing-library/jest-dom`. Follow the existing `render`/`screen` style and assert observable behavior.
- Run frontend tests from `frontend/` with `npm test -- --watchAll=false`; use `npm run build` for a production compilation check when appropriate. Report failures and pre-existing warnings accurately.
- No backend tests or backend test runner are currently present. Before adding backend test infrastructure, inspect available dependencies and explain any required framework/dependency rather than assuming pytest or FastAPI `TestClient` support is installed.
- Backend API tests should exercise request/response behavior and expected status codes. Use an isolated temporary SQLite database and avoid reading from or writing to `backend/test.db`.
- Test database constraints, authentication/authorization boundaries, transaction failures, and persistence behavior when a change touches those paths.
- Keep tests deterministic and independent. Do not rely on external services, wall-clock timing, real user data, or test execution order.
- Run the narrowest relevant test suite first, then expand checks as needed. Never report a test as passing unless it was actually run.
