import React, { useState, useEffect } from 'react';
import { format, parseISO, startOfWeek, addDays, eachDayOfInterval } from 'date-fns';
import { mealService } from '../services/api';
import MealCard from './MealCard';
import './WeeklyView.css';

const WeeklyView = ({ selectedDate, onDateChange, refreshTrigger }) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMeals();
  }, [selectedDate, refreshTrigger]);

  const fetchMeals = async () => {
    try {
      setLoading(true);
      const weekStart = startOfWeek(parseISO(selectedDate), { weekStartsOn: 1 }); // Monday
      const weekEnd = addDays(weekStart, 6); // Sunday
      
      const startDate = format(weekStart, 'yyyy-MM-dd');
      const endDate = format(weekEnd, 'yyyy-MM-dd');
      
      const data = await mealService.getMealsByDateRange(startDate, endDate);
      setMeals(data);
      setError('');
    } catch (err) {
      setError('Failed to load meals. Please try again.');
      console.error('Error fetching meals:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMealDeleted = () => {
    fetchMeals();
  };

  const handleMealUpdated = () => {
    fetchMeals();
  };

  const handleWeekNavigation = (weeks) => {
    const currentDate = parseISO(selectedDate);
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + (weeks * 7));
    onDateChange(format(newDate, 'yyyy-MM-dd'));
  };

  const weekStart = startOfWeek(parseISO(selectedDate), { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({
    start: weekStart,
    end: addDays(weekStart, 6),
  });

  const mealsByDate = weekDays.map(day => {
    const dateStr = format(day, 'yyyy-MM-dd');
    return {
      date: day,
      dateStr,
      meals: meals.filter(meal => meal.date === dateStr),
    };
  });

  const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];
  const mealTypeLabels = {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
    snack: 'Snack',
  };

  return (
    <div className="weekly-view">
      <div className="weekly-header">
        <div className="week-navigation">
          <button onClick={() => handleWeekNavigation(-1)} className="nav-btn">
            ← Previous Week
          </button>
          <h2>
            {format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}
          </h2>
          <button onClick={() => handleWeekNavigation(1)} className="nav-btn">
            Next Week →
          </button>
        </div>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => onDateChange(e.target.value)}
          className="date-picker"
        />
      </div>

      {loading ? (
        <div className="loading">Loading meals...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <div className="week-grid">
          {mealsByDate.map(({ date, dateStr, meals: dayMeals }) => {
            const totalCalories = dayMeals.reduce((sum, meal) => sum + (meal.calories || 0), 0);
            
            return (
              <div key={dateStr} className="day-column">
                <div className="day-header">
                  <h3>{format(date, 'EEE')}</h3>
                  <p className="day-date">{format(date, 'MMM d')}</p>
                  {totalCalories > 0 && (
                    <p className="day-calories">{totalCalories} cal</p>
                  )}
                </div>
                
                <div className="day-meals">
                  {mealTypes.map(type => {
                    const typeMeals = dayMeals.filter(meal => meal.meal_type === type);
                    return (
                      <div key={type} className="meal-type-group">
                        <h4 className="meal-type-label">{mealTypeLabels[type]}</h4>
                        {typeMeals.length > 0 ? (
                          <div className="meal-cards-compact">
                            {typeMeals.map(meal => (
                              <MealCard
                                key={meal.id}
                                meal={meal}
                                onDeleted={handleMealDeleted}
                                onUpdated={handleMealUpdated}
                                compact={true}
                              />
                            ))}
                          </div>
                        ) : (
                          <p className="no-meal">-</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WeeklyView;

