/**routes/apiList.js
 * Date: 12/11/2025
 * Author: Justin Rybacki
 *
 * Description: RESTful API router for shopping list items. 
 *              Provides JSON endpoints for CRUD operations.
 *
 */

const express = require('express');
const router = express.Router();

// data validator
const { body, validationResult } = require('express-validator');

// middleware for sanitization
const sanitize = require('../middleware/sanitize');

// MongoDB model
const Item = require('../models/items.js');

// GET /api/list – return all items as JSON with optional filtering
router.get('/', async (req, res) => {
  try {
    const { section, coupon } = req.query;
    const query = {};

    // build filter query if parameters exist
    if (section) query.section = section;
    if (typeof coupon !== 'undefined') query.coupon = coupon === 'true';

    const items = await Item.find(query);

    // if no items exist, return message
    if (items.length === 0) {
      return res.json({ message: 'There are currently no items on your list.' });
    }

    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error:  unable to retrieve items' });
  }});

// GET /api/list/:itemId – return single item as JSON
router.get('/:itemId', async (req, res) => {
  try {
    const item = await Item.findById(req. params.itemId);

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json(item);
  } catch (err) {
    console.error(err);
    if (err.name === 'CastError') {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.status(500).json({ error: 'Database error: unable to retrieve the item' });
  }
});

// POST /api/list – create new item
router.post(
  '/',
  sanitize,
  [
    body('itemName')
      .trim()
      .notEmpty()
      .withMessage('Please enter an item name. '),
    body('section')
      .trim()
      .notEmpty()
      .withMessage('Section is required.')
      .isIn(['produce', 'deli', 'frozen'])
      .withMessage('Section must be one of these:  produce, deli, frozen. '),
    body('coupon')
      .optional()
      .isBoolean()
      .withMessage('Coupon must be true or false.')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array() });
    }

    const { itemName, section, coupon } = req.body;
    try {
      const newItem = await Item.create({
        itemName,
        section,
        coupon:  coupon || false
      });
      res.status(201).json(newItem);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Database error: unable to add your item' });
    }
  }
);

// PUT /api/list/:itemId – update existing item
router.put(
  '/:itemId',
  sanitize,
  [
    body('itemName')
      .trim()
      .notEmpty()
      .withMessage('Please enter an item name.'),
    body('section')
      .trim()
      .notEmpty()
      .withMessage('Section is required.')
      .isIn(['produce', 'deli', 'frozen'])
      .withMessage('Section must be one of: produce, deli, frozen.'),
    body('coupon')
      .optional()
      .isBoolean()
      .withMessage('Coupon must be a boolean value.')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array() });
    }

    const { itemName, section, coupon } = req.body;
    try {
      const updatedItem = await Item.findByIdAndUpdate(
        req.params.itemId,
        { itemName, section, coupon },
        { new: true }
      );

      if (!updatedItem) {
        return res. status(404).json({ error: 'Item not found' });
      }

      res.json(updatedItem);
    } catch (err) {
      console.error(err);
      // if invalid ID format, return 404 instead of 500
      if (err.name === 'CastError') {
        return res.status(404).json({ error: 'Item not found' });
      }
      res.status(500).json({ error: 'Database error: unable to update the item' });
    }
  }
);

// DELETE /api/list/:itemId – delete item
router.delete('/:itemId', async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.itemId);

    if (!deletedItem) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json({ message: 'Item deleted' });
  } catch (err) {
    console.error(err);
    // if invalid ID format, return 404 instead of 500
    if (err.name === 'CastError') {
      return res. status(404).json({ error: 'Item not found' });
    }
    res.status(500).json({ error: 'Database error: unable to delete the item' });
  }
});

module.exports = router;