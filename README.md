# Wedding Planner

Wedding Planner is a React and FastAPI dashboard for organizing a wedding from one
place. It brings budgeting, guest invitations, seating arrangements, playlists,
and staff scheduling into a collection of configurable widgets.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running the Application](#running-the-application)
- [API Overview](#api-overview)
- [Testing](#testing)
- [Project Status](#project-status)
- [Contributing](#contributing)

## Features

- User registration and login with JWT authentication
- Editable wedding budget and amount spent
- Guest invite list with contact details and RSVP status
- Seating chart with draggable tables and guests
- Interactive budget visualization
- Wedding playlist widget
- Staff scheduling widget
- Placeholder countdown, venue, and vendor widgets
- Responsive navigation between the dashboard, login, account creation, and profile pages

## Tech Stack

### Frontend

- React 19
- React Router
- Chart.js and React Chart.js 2
- Konva and React Konva
- DayPilot React
- React Testing Library and Jest

### Backend

- Python
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic
- JWT authentication with `python-jose`
- Password hashing with `passlib` and `bcrypt`

## Project Structure

```text
wedding_planner_react_app/
├── backend/
│   ├── database.py       # SQLite engine and SQLAlchemy session setup
│   ├── main.py           # FastAPI application and API routes
│   ├── models.py         # Database models
│   ├── requirements.txt  # Backend dependencies
│   └── test.db           # Local SQLite database
└── frontend/
    ├── public/           # Public static assets
    └── src/
        ├── components/   # Dashboard widgets and reusable UI
        ├── context/      # Authentication context
        ├── pages/        # Route-level pages
        ├── styles/       # Component styles
        └── App.js        # Root application component
```

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.10 or newer

### 1. Clone the repository

```bash
git clone https://github.com/michael-marras/Wedding-Planner.git
cd Wedding-Planner
```

### 2. Set up the backend

Create and activate a virtual environment, then install the Python dependencies:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

On Windows, activate the virtual environment with:

```bash
.venv\Scripts\activate
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The API is available at `http://localhost:8000`, with interactive documentation at
`http://localhost:8000/docs`.

### 3. Set up the frontend

Open a second terminal in the project root:

```bash
cd frontend
npm install
npm start
```

Create React App will open the application at `http://localhost:3000`.

## Running the Application

1. Start the FastAPI backend on port `8000`.
2. Start the React development server on port `3000`.
3. Open `http://localhost:3000`.
4. Create an account, log in, and open the dashboard.

The frontend uses `http://localhost:8000` directly for API requests and stores the
JWT in `localStorage` after login.

## API Overview

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/register` | Create a user account |
| `POST` | `/token` | Log in and receive a JWT |
| `GET` | `/get-user` | Retrieve the authenticated user's data |
| `PATCH` | `/update-budget` | Update the user's budget or amount spent |
| `POST` | `/add-invite` | Add a guest to the invite list |
| `GET` | `/invites` | Retrieve the authenticated user's invitations |
| `GET` | `/verify-token/{token}` | Verify a JWT |

## Testing

Run the frontend test suite from the `frontend` directory:

```bash
npm test
```

The project currently includes React Testing Library and Jest coverage for the
application and seating chart.

Create a production frontend build with:

```bash
npm run build
```

## Project Status

This project is under active development. Authentication, budget management,
guest invitations, and the seating chart have implemented UI and API support.
Some dashboard widgets, such as the countdown, venue, and vendor sections, are
still placeholders.

## Contributing

Contributions are welcome. For substantial changes, please open an issue first
to discuss the proposed feature or implementation.

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Open a pull request with a clear description of the update.
