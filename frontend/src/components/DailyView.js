import React, { useState, useEffect } from 'react';
import { format, parseISO } from 'date-fns';
import { mealService } from '../services/api';
import MealCard from './MealCard';
import './DailyView.css';

const DailyView = ({ selectedDate, onDateChange, refreshTrigger }) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMeals();
  }, [selectedDate, refreshTrigger]);

  const fetchMeals = async () => {
    try {
      setLoading(true);
      const data = await mealService.getMealsByDate(selectedDate);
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

  const handleDateNavigation = (days) => {
    const currentDate = parseISO(selectedDate);
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + days);
    onDateChange(format(newDate, 'yyyy-MM-dd'));
  };

  const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];
  const mealTypeLabels = {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
    snack: 'Snack',
  };

  const mealsByType = mealTypes.map(type => ({
    type,
    label: mealTypeLabels[type],
    meals: meals.filter(meal => meal.meal_type === type),
  }));

  const totalCalories = meals.reduce((sum, meal) => sum + (meal.calories || 0), 0);

  return (
    <div className="daily-view">
      <div className="daily-header">
        <div className="date-navigation">
          <button onClick={() => handleDateNavigation(-1)} className="nav-btn">
            ← Previous
          </button>
          <h2>{format(parseISO(selectedDate), 'EEEE, MMMM d, yyyy')}</h2>
          <button onClick={() => handleDateNavigation(1)} className="nav-btn">
            Next →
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
        <>
          {totalCalories > 0 && (
            <div className="calories-summary">
              Total Calories: <strong>{totalCalories}</strong>
            </div>
          )}

          {meals.length === 0 ? (
            <div className="no-meals">
              <p>No meals planned for this day.</p>
              <p className="hint">Add a meal using the form on the left!</p>
            </div>
          ) : (
            <div className="meals-container">
              {mealsByType.map(({ type, label, meals: typeMeals }) => (
                <div key={type} className="meal-type-section">
                  <h3 className="meal-type-header">
                    {label} {typeMeals.length > 0 && `(${typeMeals.length})`}
                  </h3>
                  {typeMeals.length > 0 ? (
                    <div className="meal-cards">
                      {typeMeals.map(meal => (
                        <MealCard
                          key={meal.id}
                          meal={meal}
                          onDeleted={handleMealDeleted}
                          onUpdated={handleMealUpdated}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="no-meals-type">No {label.toLowerCase()} planned</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default DailyView;

