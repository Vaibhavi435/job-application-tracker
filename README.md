# Job Application Tracker

A full-stack web app to manage job applications, their status and interview dates.

## Features
- User registration and JWT login
- Add, edit and delete job applications
- Search by company or role
- Filter by status
- Each user sees only their own data

## Tech Stack
- Frontend: React, Vite, CSS
- Backend: Django, Django REST Framework
- Database: MySQL

## Setup

Create a MySQL database named job_tracker. Then create backend/.env with SECRET_KEY and DB_PASSWORD.

### Backend
```
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend
```
cd frontend
npm install
npm run dev
```
Open http://localhost:5173
