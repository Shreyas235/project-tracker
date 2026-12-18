# Project Tracker

A full-stack app to add, edit and delete projects.
Built to learn React, Node.js and MySQL.

## Tech stack

- Frontend: React (Vite)
- Backend: Node.js and Express
- Database: MySQL

## Setup

### 1. Database

Run this in MySQL Workbench:

```sql
CREATE DATABASE project_tracker;
USE project_tracker;

CREATE TABLE projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  status VARCHAR(100) NOT NULL
);
```

### 2. Backend

```
cd Backend
npm install
```

Copy `.env.example` to `.env` and fill in your MySQL password, then run:

```
node --watch index.js
```

### 3. Frontend

```
cd Frontend
npm install
npm run dev
```

Open http://localhost:5173