import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const mealService = {
  // Get all meals
  getAllMeals: async () => {
    const response = await api.get('/meals');
    return response.data;
  },

  // Get meals for a specific date
  getMealsByDate: async (date) => {
    const response = await api.get(`/meals?date=${date}`);
    return response.data;
  },

  // Get meals for a date range (weekly)
  getMealsByDateRange: async (startDate, endDate) => {
    const response = await api.get(`/meals?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  },

  // Get a single meal by ID
  getMealById: async (id) => {
    const response = await api.get(`/meals/${id}`);
    return response.data;
  },

  // Create a new meal
  createMeal: async (mealData) => {
    const response = await api.post('/meals', mealData);
    return response.data;
  },

  // Update a meal
  updateMeal: async (id, mealData) => {
    const response = await api.put(`/meals/${id}`, mealData);
    return response.data;
  },

  // Delete a meal
  deleteMeal: async (id) => {
    const response = await api.delete(`/meals/${id}`);
    return response.data;
  },
};

export default api;

