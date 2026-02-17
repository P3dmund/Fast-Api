# FastAPI Item Inventory System

## Overview

This project provides a complete RESTful API for managing an item inventory system, built with FastAPI and SQLite. It includes:

- A backend API with full CRUD functionality
- Automatic interactive API documentation (Swagger UI and ReDoc)
- A simple frontend interface for testing the API
- SQLite database integration with SQLAlchemy ORM

## Features

- **Item Management**: Create, read, update, and delete inventory items
- **RESTful API**: Properly structured endpoints following REST conventions
- **Interactive Documentation**: Built-in Swagger UI and ReDoc documentation
- **Frontend Interface**: Simple HTML/JavaScript interface for testing
- **Database**: SQLite with SQLAlchemy for data persistence

## Installation

1. Clone the repository:
```
git clone https://github.com/p3dmund/Fast-Api.git
cd Fast-Api
```

2. Create and activate a virtual environment:
```
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Application

Start the development server:
```
uvicorn app.main:app --reload
```

The application will be available at:
- Frontend: http://localhost:8000
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## API Endpoints

- `GET /` - Frontend interface
- `POST /items/` - Create a new item
- `GET /items/` - List all items
- `GET /items/{item_id}` - Get a specific item
- `PATCH /items/{item_id}` - Update an item
- `DELETE /items/{item_id}` - Delete an item

## Project Structure

```
fastapi_rest_app/
├── app/
│   ├── __init__.py
│   ├── main.py         # FastAPI application and routes
│   ├── database.py     # Database configuration
│   ├── models.py       # SQLAlchemy models
│   ├── schemas.py      # Pydantic models
│   ├── crud.py         # Database operations
│   └── static/         # Frontend files
│       ├── index.html
│       └── script.js
├── requirements.txt    # Dependencies
└── README.md           # This file
```

## Configuration

The application uses the following configuration:

- Database: SQLite (sql_app.db)
- Host: 127.0.0.1
- Port: 8000

These can be modified in `app/main.py` and `app/database.py`.

## Dependencies

- FastAPI
- Uvicorn (ASGI server)
- SQLAlchemy (ORM)
- Python-dotenv (Environment variables)
- Python-multipart (Form parsing)

See `requirements.txt` for specific versions.
Check if version are updated
