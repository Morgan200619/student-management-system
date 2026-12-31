# Student Management System

Full-stack capstone starter: React + Vite + React Router, Node.js + Express, PostgreSQL.

## Requirements
- Node.js 20.19+ (or a current supported LTS)
- PostgreSQL 15+
- npm and Git

## 1. Database setup
Open PowerShell and connect as your PostgreSQL administrator (replace `postgres` if your admin username differs):

```powershell
psql -U postgres -h localhost -p 5432
```

At the `postgres=#` prompt, run:
```sql
CREATE USER student_admin WITH PASSWORD 'ChangeThis_StrongPassword_2026';
CREATE DATABASE student_management OWNER student_admin;
\q
```

Then run the schema:
```powershell
psql -U student_admin -h localhost -p 5432 -d student_management -f .\backend\database\schema.sql
```

If `psql` is not recognized, use the full path, commonly:
```powershell
& "C:\Program Files\PostgreSQL\15\bin\psql.exe" -U postgres -h localhost -p 5432
```

## 2. Configure backend
```powershell
cd .\backend
Copy-Item .env.example .env
notepad .env
```
Set `DB_PASSWORD` to the password you assigned to `student_admin`. Do not share `.env` or commit it to Git.

Install and start:
```powershell
npm install
npm run dev
```
API: http://localhost:5000/api/health

## 3. Configure frontend (open a second PowerShell terminal)
From the project root:
```powershell
cd .\frontend
npm install
npm run dev
```
Open the URL printed by Vite, normally http://localhost:5173.

## 4. Test the connection
With backend and frontend running, open:
- API health: http://localhost:5000/api/health
- Students API: http://localhost:5000/api/students
- Web app: http://localhost:5173

Create a student in the web app. Refresh the page; the record should remain because it is stored in PostgreSQL.

## 5. Useful PostgreSQL commands
```powershell
psql -U student_admin -h localhost -p 5432 -d student_management
```
Inside psql:
```sql
\dt
SELECT * FROM students ORDER BY created_at DESC;
SELECT COUNT(*) FROM students;
\q
```

## Project layout
- `backend/database/schema.sql`: database schema
- `backend/src`: Express API, validation, routes
- `frontend/src`: React pages and components
- `backend/uploads`: uploaded profile pictures (created automatically)

## Notes
- Student ID, email and contact number are unique in the database.
- API list supports `page`, `limit`, `search`, `status`, `sortBy`, and `order`.
- Uploaded images are served from `/uploads`.
- This capstone starter does not include user login/roles. Add authentication and authorization before using real student data publicly.
- Before deployment, use a managed PostgreSQL database, set environment variables in the host dashboard, configure CORS for your real frontend domain, and use HTTPS.
