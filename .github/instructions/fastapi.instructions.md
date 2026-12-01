---
applyTo: "backend/main.py"
---

# FastAPI

- The FastAPI application, route handlers, Pydantic models, authentication helpers, and database dependency currently live in `backend/main.py`. Follow this existing organization for focused changes; introduce routers or service modules only when scope or complexity justifies the architectural change.
- Define request and response boundaries with Pydantic models. Match the installed Pydantic style already present (including `ConfigDict` and `from_attributes=True`) and validate inputs at the API boundary.
- Use FastAPI dependency injection for shared concerns. Database sessions are supplied through `get_db`; authenticated endpoints use the existing `get_current_user` dependency.
- Keep route handlers responsible for HTTP concerns and straightforward orchestration. Move business rules into focused helpers when that improves reuse or makes handlers materially easier to understand; do not create service layers by default.
- Use appropriate HTTP status codes and FastAPI `HTTPException` responses for expected API failures. Keep response shapes and error details consistent across related endpoints.
- Keep endpoint paths, methods, request field names, response models, authentication requirements, and frontend `fetch` callers in sync. Document meaningful API behavior through model and route declarations.
- Avoid returning ORM objects without an explicit response model when a stable public response shape is needed. Do not expose password hashes, token secrets, or other internal fields.
- Keep database access within the injected session lifecycle. Commit successful writes and handle failed transactions explicitly; do not leave a failed session in an unusable state.
