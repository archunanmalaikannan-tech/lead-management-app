# Lead Management Application

## Objective

This is a full-stack Lead Management Application built using Django REST Framework, React JS, JWT Authentication, and PostgreSQL.

## Tech Stack

* Backend: Django REST Framework
* Frontend: React JS
* Authentication: JWT
* Database: PostgreSQL

## Features

* User Login (JWT Authentication)
* Create Lead
* List Leads
* Edit Lead
* Delete Lead
* Protected APIs
* Professional UI

## Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

## API Endpoints

| Method | Endpoint         | Description |
| ------ | ---------------- | ----------- |
| POST   | /api/token/      | Login       |
| GET    | /api/leads/      | List Leads  |
| POST   | /api/leads/      | Create Lead |
| PATCH  | /api/leads/{id}/ | Update Lead |
| DELETE | /api/leads/{id}/ | Delete Lead |

## Database

PostgreSQL is used as the database.

Update settings.py:

```
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'lead_db',
        'USER': 'postgres',
        'PASSWORD': 'postgres',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
```

## Author

Your Name
