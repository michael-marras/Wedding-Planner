---
applyTo: "backend/**/*.py"
---

# Python backend

- Follow the existing backend organization and Python style. The current backend is a small set of modules (`main.py`, `models.py`, and `database.py`); do not introduce packages or layers without a concrete need.
- Write readable, idiomatic Python and add type hints for new or changed public functions, request/data boundaries, and non-obvious values where they improve clarity. Match the Python syntax and typing style already used in the code.
- Keep functions focused and avoid abstractions that only wrap a single operation without improving reuse or clarity.
- Handle errors explicitly and close or release resources through the existing lifecycle patterns. Do not silently swallow exceptions or return success-shaped fallbacks.
- Keep dependency changes in `backend/requirements.txt`. Dependencies are currently unpinned there; do not assume a `pyproject.toml`, lockfile, or environment manager exists, and explain any proposed dependency addition.
- Preserve existing module responsibilities and import conventions. Verify changes with the checks and test tooling actually configured in the repository; do not assume a backend test runner is installed.
