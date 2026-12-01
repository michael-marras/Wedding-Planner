---
applyTo: "frontend/src/**/*.js"
---

# React frontend

- Keep page-level composition in `frontend/src/pages/` and reusable UI in `frontend/src/components/`, following the current file organization. Shared authentication state belongs to the existing context in `frontend/src/context/Context.js`; do not introduce a second source of truth.
- The project uses JavaScript with JSX, not TypeScript. Preserve `.js` files and use clear prop names and JSDoc where useful; do not add TypeScript or a runtime prop-validation dependency without an explicitly scoped migration.
- Use function components and React hooks consistently with the existing code. Call hooks unconditionally at the top level of components or custom hooks, and keep effect dependencies complete.
- Keep state as close as practical to the UI that owns it. Use the existing auth context for shared user state; avoid duplicating derived state or adding global state libraries without a concrete need.
- Make components reusable where it improves clarity, but avoid extracting one-off UI or introducing abstractions before repetition or complexity warrants them.
- Keep API communication consistent with the existing direct `fetch` calls unless the task calls for a shared client. The current backend is `http://localhost:8000`; coordinate changes to URLs, methods, headers, payload names, and response shapes with the FastAPI endpoint.
- Preserve the API's snake_case fields and explicitly map them where the UI uses camelCase (for example invite plus-one fields). Include bearer authorization for protected endpoints using the existing token convention.
- Handle pending and failed requests visibly. Follow existing loading/error-state patterns, check `response.ok`, and avoid hiding failures behind success-shaped defaults.
- Avoid unnecessary renders and memoization. Prefer simple state and derived values; add memoization only when there is a demonstrated performance or identity-sensitive need.
- Follow the installed React Router usage (`react-router`) and route definitions in `frontend/src/index.js`; avoid introducing a competing routing convention.
- Add or update focused frontend tests using the existing Create React App/Jest and React Testing Library setup. Prefer user-visible assertions through Testing Library over implementation-detail assertions.
