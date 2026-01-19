import React, { useState } from 'react';
import './App.css';
import MealForm from './components/MealForm';
import DailyView from './components/DailyView';
import WeeklyView from './components/WeeklyView';
import { format } from 'date-fns';

function App() {
  const [view, setView] = useState('daily');
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleMealAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🍽️ Daily Meal Planner</h1>
        <nav className="view-toggle">
          <button 
            className={view === 'daily' ? 'active' : ''}
            onClick={() => setView('daily')}
          >
            Daily View
          </button>
          <button 
            className={view === 'weekly' ? 'active' : ''}
            onClick={() => setView('weekly')}
          >
            Weekly View
          </button>
        </nav>
      </header>

      <main className="app-main">
        <div className="meal-form-container">
          <MealForm 
            onMealAdded={handleMealAdded}
            selectedDate={selectedDate}
          />
        </div>

        <div className="meal-view-container">
          {view === 'daily' ? (
            <DailyView 
              selectedDate={selectedDate}
              onDateChange={handleDateChange}
              refreshTrigger={refreshTrigger}
            />
          ) : (
            <WeeklyView 
              selectedDate={selectedDate}
              onDateChange={handleDateChange}
              refreshTrigger={refreshTrigger}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

