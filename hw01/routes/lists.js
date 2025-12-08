/**routes/list.js
 * Date: 10/19/2025
 * Author: Justin Rybacki
 *
 * Description: Router handling of /list endpoints for the shopping list app.
 *
 */

const express = require('express');
const router = express.Router();

// data validator
const { body, validationResult } = require('express-validator');

// data array from data.js
const { itemList } = require('../data/data.js');

// middleware for sanitatio and validation
const sanitize = require('../middleware/sanitize');
const validate = require('../middleware/validate');

// MongoDB model (product data from database)
const Item = require('../models/items.js');

// footer GitHub URL
const GITHUB_URL = 'https://github.com/Mathiar/';

// GET /list – return items from MongoDB
router.get('/', async (req, res) => {
  try {
    const items = await Item.find({});
    const itemList = items.map(i => ({
      id: i._id.toString(),
      itemName: i.itemName,
      section: i.section,
      coupon: i.coupon
    }));
    res.render('list', {
      pageTitle: 'CollaborCart – Full List',
      itemList,
      githubUrl: GITHUB_URL
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Database error: unable to product items');
  }
});

// GET /list/search – now using MongoDB retrieval
//   ?section=...   (produce, deli, frozen, etc.)
//   ?coupon=true   (optional, boolean)
router.get('/search', async (req, res) => {
  try {
    const { section, coupon } = req.query;
    if (!section && typeof coupon === 'undefined') {
      return res.status(400).send('Your request was not specific enough. Please provide a section or coupon to query.');
    }

    const query = {};
    if (section) query.section = section;
    if (typeof coupon !== 'undefined') query.coupon = coupon === 'true';

    const results = await Item.find(query);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).send('Database error: unable to search for product items');
  }
});

// POST /list/add – adding new item 
// - [updated to support form input]
// - [updated to support MongoDB]
//   Required fields: itemName, section
//   Optional: coupon (default false)
router.get('/add', (req, res) => {
  res.render('addItem', {
    pageTitle: 'Add New Item',
    errors: [],
    oldInput: {},
    githubUrl: GITHUB_URL
  });
});

router.post(
  '/add',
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
      .equals('true')
      .withMessage('Coupon must be true when checked.')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render('errors', {
        pageTitle: 'Error – Add Item',
        errorArray: errors.array(),
        urlPath: '/list/add',
        githubUrl: GITHUB_URL
      });
    }

    const { itemName, section, coupon } = req.body;
    try {
      await Item.create({
        itemName,
        section,
        coupon: coupon === 'true'
      });
      res.redirect('/list');
    } catch (err) {
      console.error(err);
      res.status(500).send('Database error: unable to add your item');
    }
  }
);

// POST /list/delete – deleting items
// - [updated to support MongoDB]
router.get('/delete', async (req, res) => {
  try {
    const items = await Item.find({});
    const itemList = items.map(i => ({ id: i._id.toString(), itemName: i.itemName }));
    res.render('deleteItem', {
      pageTitle: 'Delete Item',
      itemList,
      errors: [],
      githubUrl: GITHUB_URL
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Database error: unable to retrieve list items');
  }
});

router.post(
  '/delete',
  sanitize,
  [
    body('itemId')
      .notEmpty()
      .withMessage('Please select an item to delete.')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render('errors', {
        pageTitle: 'Error – Delete Item',
        errorArray: errors.array(),
        urlPath: '/list/delete',
        githubUrl: GITHUB_URL
      });
    }

    const { itemId } = req.body;
    try {
      await Item.findByIdAndDelete(itemId);
      res.redirect('/list');
    } catch (err) {
      console.error(err);
      res.status(500).send('Database error: unable to delete this product');
    }
  }
);

// GET /list/:id – return single item or 404
// - [updated to support MongoDB]
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).send('We were unable to find the item you are looking for. Please try a different item.');
    }
    const out = {
      id: item._id.toString(),
      itemName: item.itemName,
      section: item.section,
      coupon: item.coupon
    };
    res.render('item', {
      pageTitle: `Item #${out.id}`,
      item: out,
      githubUrl: GITHUB_URL
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Database error: unable to retrieve the item');
  }
});

module.exports = router;