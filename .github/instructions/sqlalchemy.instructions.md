---
applyTo: "backend/main.py,backend/models.py,backend/database.py"
---

# SQLAlchemy

- SQLAlchemy models currently use the declarative base from `backend/database.py`, classic `Column` declarations, and ORM relationships. Match the existing SQLAlchemy version and style rather than mixing in a different mapping API without a deliberate migration.
- Keep model and database configuration in their existing modules. Define relationships with consistent `back_populates` on both sides and make foreign-key, nullability, uniqueness, defaults, and delete behavior intentional.
- Use the `SessionLocal` factory through FastAPI's `get_db` dependency. Ensure each request-scoped session is closed; do not create unmanaged global sessions.
- Use the existing query style consistently. Avoid repeated queries in loops, fetch only what is needed, and consider eager loading only when it addresses a real query pattern.
- Keep writes transactional. Commit successful mutations and roll back appropriately when an operation fails; preserve database integrity constraints and handle expected constraint conflicts at the API boundary.
- `Base.metadata.create_all(bind=engine)` currently runs in `backend/models.py` at import time. It creates missing tables but does not evolve existing schemas; do not treat it as a migration system or remove/replace it casually.
- Do not assume Alembic, async SQLAlchemy, or a particular SQLAlchemy major version is configured. Explain and coordinate any migration or version change that is needed.
