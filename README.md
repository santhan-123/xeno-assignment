# Xeno Assignment Dashboard App

This repository contains a full-stack dashboard application with a Node.js/Express backend and a React frontend.

## Project Structure

```
backend/    # Node.js/Express API server
frontend/   # React dashboard client
```

### Backend

- Built with Node.js, Express, and Prisma ORM.
- API endpoints for metrics and dashboard data.
- Configuration via `.env` file.

#### Setup

1. Install dependencies:
   ```
   cd backend
   npm install
   ```
2. Set up your database in `prisma/schema.prisma` and run migrations as needed.
3. Start the backend server:
   ```
   npm start
   ```

### Frontend

- Built with React.
- Visualizes metrics and dashboard data from the backend API.

#### Setup

1. Install dependencies:
   ```
   cd frontend
   npm install
   ```
2. Start the frontend development server:
   ```
   npm start
   ```

## Usage

- Start both backend and frontend servers.
- Access the dashboard via your browser (usually at `http://localhost:3000`).
- The frontend communicates with the backend API for data.

## Contributing

Feel free to fork, submit issues, or open pull requests!


