import React, { useState } from 'react';
import { mealService } from '../services/api';
import './MealForm.css';

const MealForm = ({ onMealAdded, selectedDate }) => {
  const [formData, setFormData] = useState({
    meal_name: '',
    meal_type: 'breakfast',
    date: selectedDate,
    description: '',
    calories: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const mealTypes = [
    { value: 'breakfast', label: 'Breakfast' },
    { value: 'lunch', label: 'Lunch' },
    { value: 'dinner', label: 'Dinner' },
    { value: 'snack', label: 'Snack' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const mealData = {
        ...formData,
        date: formData.date || selectedDate,
        calories: formData.calories ? parseInt(formData.calories) : null,
      };

      await mealService.createMeal(mealData);
      setSuccess('Meal added successfully!');
      
      // Reset form
      setFormData({
        meal_name: '',
        meal_type: 'breakfast',
        date: selectedDate,
        description: '',
        calories: '',
      });

      // Notify parent component
      if (onMealAdded) {
        onMealAdded();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add meal. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="meal-form">
      <h2>Add New Meal</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="meal_name">Meal Name *</label>
          <input
            type="text"
            id="meal_name"
            name="meal_name"
            value={formData.meal_name}
            onChange={handleChange}
            required
            placeholder="e.g., Grilled Chicken Salad"
          />
        </div>

        <div className="form-group">
          <label htmlFor="meal_type">Meal Type *</label>
          <select
            id="meal_type"
            name="meal_type"
            value={formData.meal_type}
            onChange={handleChange}
            required
          >
            {mealTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date *</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date || selectedDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Optional meal description..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="calories">Calories</label>
          <input
            type="number"
            id="calories"
            name="calories"
            value={formData.calories}
            onChange={handleChange}
            min="0"
            placeholder="Optional"
          />
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Adding...' : 'Add Meal'}
        </button>
      </form>
    </div>
  );
};

export default MealForm;

