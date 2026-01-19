const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// GET all meals
router.get('/', async (req, res) => {
  try {
    const { date, startDate, endDate } = req.query;
    let query, params;

    if (startDate && endDate) {
      // Get meals for a date range (weekly view)
      query = 'SELECT * FROM meals WHERE date >= $1 AND date <= $2 ORDER BY date, meal_type';
      params = [startDate, endDate];
    } else if (date) {
      // Get meals for a specific date (daily view)
      query = 'SELECT * FROM meals WHERE date = $1 ORDER BY meal_type';
      params = [date];
    } else {
      // Get all meals
      query = 'SELECT * FROM meals ORDER BY date DESC, meal_type';
      params = [];
    }

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching meals:', error);
    res.status(500).json({ error: 'Failed to fetch meals' });
  }
});

// GET a single meal by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM meals WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Meal not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching meal:', error);
    res.status(500).json({ error: 'Failed to fetch meal' });
  }
});

// CREATE a new meal
router.post('/', async (req, res) => {
  try {
    const { meal_name, meal_type, date, description, calories } = req.body;
    
    if (!meal_name || !meal_type || !date) {
      return res.status(400).json({ error: 'meal_name, meal_type, and date are required' });
    }

    const result = await pool.query(
      'INSERT INTO meals (meal_name, meal_type, date, description, calories) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [meal_name, meal_type, date, description || null, calories || null]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating meal:', error);
    res.status(500).json({ error: 'Failed to create meal' });
  }
});

// UPDATE a meal
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { meal_name, meal_type, date, description, calories } = req.body;
    
    const result = await pool.query(
      'UPDATE meals SET meal_name = $1, meal_type = $2, date = $3, description = $4, calories = $5, updated_at = CURRENT_TIMESTAMP WHERE id = $6 RETURNING *',
      [meal_name, meal_type, date, description, calories, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Meal not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating meal:', error);
    res.status(500).json({ error: 'Failed to update meal' });
  }
});

// DELETE a meal
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM meals WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Meal not found' });
    }
    
    res.json({ message: 'Meal deleted successfully', meal: result.rows[0] });
  } catch (error) {
    console.error('Error deleting meal:', error);
    res.status(500).json({ error: 'Failed to delete meal' });
  }
});

module.exports = router;

