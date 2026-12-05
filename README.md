# Week 3 — Student Management REST API

RESTful backend API built with **Node.js**, **Express.js**, and **MySQL** (`mysql2/promise`) for the Codomax Digital Solutions Internship (Module 03).

## Setup MySQL Database

1. Start MySQL and run `schema.sql`:
   ```bash
   mysql -u root -p < schema.sql
   ```
2. Copy `.env.example` to `.env` and update your MySQL credentials:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies and start the API server:
   ```bash
   npm install
   npm start
   ```

## API Endpoints
- `GET /api/health` — Verify server and MySQL database connectivity
- `GET /api/students` — Retrieve all students (supports `?search=` and `?department=`)
- `GET /api/students/:id` — Retrieve a single student by ID
- `POST /api/students` — Register a new student
- `PUT /api/students/:id` — Update student details
- `DELETE /api/students/:id` — Delete a student

## Postman Collection
Import `postman_collection.json` into Postman to test all endpoints against `http://localhost:5000`.

## Run Automated API Tests
```bash
npm test
```
