import React, { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { mealService } from '../services/api';
import './MealCard.css';

const MealCard = ({ meal, onDeleted, onUpdated, compact = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    meal_name: meal.meal_name,
    meal_type: meal.meal_type,
    date: meal.date,
    description: meal.description || '',
    calories: meal.calories || '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const mealTypeLabels = {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
    snack: 'Snack',
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this meal?')) {
      return;
    }

    try {
      setLoading(true);
      await mealService.deleteMeal(meal.id);
      if (onDeleted) {
        onDeleted();
      }
    } catch (err) {
      setError('Failed to delete meal');
      console.error('Error deleting meal:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setError('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      meal_name: meal.meal_name,
      meal_type: meal.meal_type,
      date: meal.date,
      description: meal.description || '',
      calories: meal.calories || '',
    });
    setError('');
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      setError('');
      const updatedMeal = {
        ...editData,
        calories: editData.calories ? parseInt(editData.calories) : null,
      };
      await mealService.updateMeal(meal.id, updatedMeal);
      setIsEditing(false);
      if (onUpdated) {
        onUpdated();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update meal');
      console.error('Error updating meal:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  if (isEditing) {
    return (
      <div className={`meal-card ${compact ? 'compact' : ''} editing`}>
        <div className="edit-form">
          <input
            type="text"
            name="meal_name"
            value={editData.meal_name}
            onChange={handleChange}
            className="edit-input"
            placeholder="Meal name"
          />
          <select
            name="meal_type"
            value={editData.meal_type}
            onChange={handleChange}
            className="edit-select"
          >
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snack">Snack</option>
          </select>
          <input
            type="date"
            name="date"
            value={editData.date}
            onChange={handleChange}
            className="edit-input"
          />
          <textarea
            name="description"
            value={editData.description}
            onChange={handleChange}
            className="edit-textarea"
            placeholder="Description"
            rows="2"
          />
          <input
            type="number"
            name="calories"
            value={editData.calories}
            onChange={handleChange}
            className="edit-input"
            placeholder="Calories"
          />
          {error && <div className="error-text">{error}</div>}
          <div className="edit-actions">
            <button onClick={handleSave} disabled={loading} className="save-btn">
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button onClick={handleCancel} disabled={loading} className="cancel-btn">
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`meal-card ${compact ? 'compact' : ''}`}>
      <div className="meal-card-header">
        <h4 className="meal-name">{meal.meal_name}</h4>
        <span className="meal-type-badge">{mealTypeLabels[meal.meal_type]}</span>
      </div>
      
      {meal.description && (
        <p className="meal-description">{meal.description}</p>
      )}
      
      <div className="meal-card-footer">
        <div className="meal-info">
          {meal.calories && (
            <span className="calories-badge">{meal.calories} cal</span>
          )}
          {!compact && (
            <span className="meal-date">
              {format(parseISO(meal.date), 'MMM d, yyyy')}
            </span>
          )}
        </div>
        <div className="meal-actions">
          <button onClick={handleEdit} className="edit-btn" title="Edit meal">
            ✏️
          </button>
          <button onClick={handleDelete} className="delete-btn" title="Delete meal" disabled={loading}>
            {loading ? '...' : '🗑️'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MealCard;

