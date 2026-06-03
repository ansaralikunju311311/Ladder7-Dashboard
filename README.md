# Ladder 7 - User Analytics Dashboard

A modern, full-stack User Analytics Dashboard built using **React** for the frontend and **Node.js + Express + MongoDB** for the backend, following a clean MVC architecture.

## Features

- **Responsive Analytics Dashboard**: Key metrics (Total, Active, Inactive users, and Active Ratio) with interactive charts (User growth trend over the last 30 days and Role breakdown distribution) using **Recharts**.
- **User Management System**: A detailed table supporting:
  - Search by name
  - Filter by account status (Active vs. Inactive)
  - Column sorting (by Name, Role, Status, and Creation Date)
  - Full CRUD operations with modals for Creating, Editing, and Deleting users
  - Toast notifications via **React Toastify**
- **Dark Mode Support**: Context-driven theme toggler persisting preferences in local storage.
- **Robust API Backend**: 
  - Standard RESTful routes with paginated, searchable, and sortable endpoints
  - Request validation middleware
  - Standardized error-handling middleware for handling CastErrors, validation issues, and duplicate key constraints

---

## Tech Stack

### Frontend
- **React 18** (Vite-based scaffolding)
- **Tailwind CSS v4** (Modern utility styling and seamless dark mode configuration)
- **Recharts** (Visual dashboard graphs)
- **Lucide React** (Modern, clean icon pack)
- **React Toastify** (User actions alert popups)

### Backend
- **Node.js** & **Express**
- **MongoDB** & **Mongoose** (ODM, schemas, validation, and data aggregation)
- **dotenv** (Environment variable loading)
- **cors** (Cross-Origin Resource Sharing handling)
- **nodemon** (Hot reloading in development)

---

## Project Structure

```bash
├── backend/
│   ├── src/
│   │   ├── config/          # DB connections
│   │   ├── controllers/     # Route logic (MVC Controllers)
│   │   ├── middlewares/     # Custom error handler & body validator
│   │   ├── models/          # User Mongoose Schema (MVC Models)
│   │   ├── routes/          # Express API Endpoints (MVC Routes)
│   │   ├── app.js           # Express App declaration
│   │   ├── server.js        # App entry point
│   │   └── seed.js          # Database mock data seeder
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable Layout & Context elements
│   │   ├── hooks/           # Custom data fetching hooks (useUsers, useDashboard)
│   │   ├── pages/           # Dashboard & UserManagement pages
│   │   ├── services/        # Fetch API Client service
│   │   ├── App.jsx          # Route configuration and styling layout
│   │   ├── index.css        # Main stylesheet (Tailwind configuration)
│   │   └── main.jsx
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   └── package.json
└── README.md
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/en/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally (port `27017`) or a remote Atlas connection string.

### Setup Instructions

1. **Clone and open the directory**
   ```bash
   cd "Dashboard"
   ```

2. **Setup the Backend**
   ```bash
   cd backend
   # Install dependencies
   npm install
   ```
   Configure the environment variables by duplicating the example file:
   ```bash
   copy .env.example .env
   # Or manually edit .env to ensure your MONGODB_URI is correct
   ```
   Seed the database with dummy users (Optional but recommended):
   ```bash
   npm run seed
   ```
   Start the backend server in development mode:
   ```bash
   npm run dev
   ```
   *The server runs by default on `http://localhost:5000`.*

3. **Setup the Frontend**
   Open a new terminal session and:
   ```bash
   cd frontend
   # Install dependencies
   npm install
   # Build the tailwind CSS files and boot the development server
   npm run dev
   ```
   *The client dev environment runs on `http://localhost:5174/` (or `http://localhost:5173/` if available).*

---

## Documentation

- Detailed API Endpoint contracts can be found in the [API_DOCUMENTATION.md](file:///c:/Users/ansar/OneDrive/Desktop/Ladder%207/Dashboard/API_DOCUMENTATION.md) file.
# Ladder7-Dashboard
