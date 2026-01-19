# Daily Meal Planner

A full-stack web application for planning and managing daily meals. Built with React (frontend), Node.js with Express (backend), and PostgreSQL (database).

## Features

- ✅ **Daily Meal Planning**: Plan meals for specific days with meal types (Breakfast, Lunch, Dinner, Snack)
- ✅ **Weekly View**: View and manage meals for an entire week
- ✅ **CRUD Operations**: Create, Read, Update, and Delete meals
- ✅ **Meal Details**: Add descriptions and calorie information
- ✅ **Responsive Design**: Works on desktop and mobile devices
- ✅ **Modern UI**: Beautiful gradient design with smooth interactions

## Tech Stack

### Frontend
- React 18
- Axios for API calls
- date-fns for date manipulation
- CSS3 with modern styling

### Backend
- Node.js
- Express.js
- PostgreSQL
- pg (PostgreSQL client)

## Project Structure

```
daily-meal-planner/
├── backend/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── database/
│   │   ├── schema.sql           # Database schema
│   │   └── init.js              # Database initialization
│   ├── routes/
│   │   └── meals.js             # API routes for meals
│   ├── server.js                # Express server entry point
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── MealForm.js      # Form to add new meals
│   │   │   ├── DailyView.js     # Daily meal view
│   │   │   ├── WeeklyView.js    # Weekly meal view
│   │   │   └── MealCard.js      # Individual meal card component
│   │   ├── services/
│   │   │   └── api.js           # API service layer
│   │   ├── App.js               # Main app component
│   │   └── index.js             # React entry point
│   └── package.json
└── README.md
```

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- PostgreSQL (v12 or higher)

## Setup Instructions

### 1. Database Setup

First, create a PostgreSQL database:

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE meal_planner;

# Exit psql
\q
```

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=meal_planner
DB_USER=postgres
DB_PASSWORD=your_password
```

Replace `your_password` with your PostgreSQL password.

4. Initialize the database schema:
The schema will be automatically created when you start the server for the first time.

5. Start the backend server:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

If you don't create this file, it will default to `http://localhost:5000/api`.

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

### Meals

- `GET /api/meals` - Get all meals
- `GET /api/meals?date=YYYY-MM-DD` - Get meals for a specific date
- `GET /api/meals?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD` - Get meals for a date range
- `GET /api/meals/:id` - Get a single meal by ID
- `POST /api/meals` - Create a new meal
- `PUT /api/meals/:id` - Update a meal
- `DELETE /api/meals/:id` - Delete a meal

### Health Check

- `GET /api/health` - Check if server is running

## Usage

1. **Adding a Meal**: Use the form on the left side to add a new meal. Fill in the meal name, select the meal type, choose a date, and optionally add a description and calories.

2. **Daily View**: View all meals for a specific day. Use the navigation buttons or date picker to switch between days.

3. **Weekly View**: Switch to weekly view to see all meals for the current week. Navigate between weeks using the navigation buttons.

4. **Editing a Meal**: Click the edit button (✏️) on any meal card to modify its details.

5. **Deleting a Meal**: Click the delete button (🗑️) on any meal card to remove it.

## Database Schema

The `meals` table has the following structure:

- `id` (SERIAL PRIMARY KEY)
- `meal_name` (VARCHAR(255))
- `meal_type` (VARCHAR(50)) - breakfast, lunch, dinner, or snack
- `date` (DATE)
- `description` (TEXT)
- `calories` (INTEGER)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Learning Concepts Covered

This project demonstrates:

1. **Full-Stack Development**: Integration of frontend and backend
2. **RESTful API Design**: Proper HTTP methods and status codes
3. **CRUD Operations**: Create, Read, Update, Delete functionality
4. **Database Integration**: PostgreSQL connection and queries
5. **React Hooks**: useState, useEffect for state management
6. **Component Architecture**: Reusable React components
7. **API Communication**: Axios for HTTP requests
8. **Date Handling**: Using date-fns for date manipulation
9. **Responsive Design**: CSS Grid and Flexbox for layouts
10. **Error Handling**: Try-catch blocks and error messages

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Verify database credentials in `.env` file
- Check if the database exists

### CORS Issues
- Ensure the backend CORS middleware is configured
- Check that the frontend API URL matches the backend URL

### Port Already in Use
- Change the PORT in backend `.env` file
- Update frontend API URL accordingly

## Future Enhancements

- User authentication and authorization
- Meal templates and favorites
- Nutrition tracking and goals
- Shopping list generation
- Recipe integration
- Meal sharing and social features

## License

This project is open source and available for learning purposes.

