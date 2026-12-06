---
applyTo: "backend/database.py,backend/models.py,backend/main.py"
---

# SQLite

- SQLite is the configured database (`sqlite:///./test.db`). Keep SQL and connection behavior compatible with SQLite; do not rely on PostgreSQL-specific types, operators, locking, or server features.
- Preserve schema integrity with appropriate primary keys, foreign keys, `NOT NULL`, uniqueness constraints, and indexes based on actual access patterns. SQLite foreign-key enforcement is not enabled explicitly in the current engine setup; verify/configure it before relying on cascade or referential behavior.
- Keep transactions short and explicit. Use the request-scoped SQLAlchemy session, commit only successful changes, and roll back failed writes.
- SQLite supports concurrent readers but has more limited write concurrency than a server database. Avoid holding transactions open across unrelated work and do not assume high-concurrency server-database behavior.
- The configured path is relative to the process working directory. Do not move, overwrite, or delete database files as part of routine code changes.
- `create_all` does not apply schema changes to existing databases. Evolve schemas with a safe, reviewed migration or data-preserving procedure; do not assume a migration tool is configured.
- Use an isolated temporary database for database tests so they cannot alter `backend/test.db`; account for SQLite connection/thread settings when configuring test connections.
