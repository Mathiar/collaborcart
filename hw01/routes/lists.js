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

// footer GitHub URL
const GITHUB_URL = 'https://github.com/Mathiar/';

// GET /list – return JSON items
router.get('/', (req, res) => {
  res.render('list', {
    pageTitle: 'CollaborCart – Full List',
    itemList,
    githubUrl: GITHUB_URL
  });
});

// GET /list/search – using query filter string
//   ?section=...   (produce, deli, frozen, etc.)
//   ?coupon=true   (optional, boolean)
router.get('/search', (req, res) => {
	const { section, coupon } = req.query;

	// missing query parameters or bad request error / response
	if (!section && typeof coupon === 'undefined') {
		return res
			.status(400)
			.send('Your request was not specific enough. Please provide a section or coupon to query.');
	}

	let results = itemList;

	if (section) {
		results = results.filter(i => i.section === section);
	}

	if (typeof coupon !== 'undefined') {
		const wantsCoupon = coupon === 'true';
		results = results.filter(i => i.coupon === wantsCoupon);
	}

	res.json(results);
});

// POST /list/add – adding new item [updated to support form input]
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
      .withMessage('Please enter an item name.')
      .isLength({ max: 50 })
      .withMessage('Item name must be less than 50 characters.'),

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
  (req, res) => {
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
    const newItem = {
      id: itemList.length + 1,
      itemName,
      section,
      coupon: coupon === 'true'
    };
    itemList.push(newItem);
    res.redirect('/list');
  }
);

// POST /list/delete – deleting items
router.get('/delete', (req, res) => {
  res.render('deleteItem', {
    pageTitle: 'Delete Item',
    itemList,
    errors: [],
    githubUrl: GITHUB_URL
  });
});

router.post(
  '/delete',
  sanitize,
  [
    body('itemId')
      .notEmpty()
      .withMessage('Please select an item to delete.')
      .isInt({ min: 1 })
      .withMessage('No Item ID was found.')
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render('errors', {
    pageTitle: 'Error – Add Item',
    errorArray: errors.array(),
    urlPath: '/list/delete',
    githubUrl: GITHUB_URL
      });
    }

    const idToRemove = parseInt(req.body.itemId, 10);
    const index = itemList.findIndex(i => i.id === idToRemove);
    if (index === -1) {
      // should not happen because of validation, but just in case?
      return res.status(404).render('errors', {
        errorArray: [{ msg: 'Item not found.' }],
        urlPath: '/list/delete',
        githubUrl: GITHUB_URL
      });
    }

    // remove the item from the in‑memory array
    itemList.splice(index, 1);
	// send user to the list page for their review
    res.redirect('/list');
  }
);

// GET /list/:id – return single item or 404
router.get('/:id', (req, res) => {
	const id = parseInt(req.params.id, 10);
	const item = itemList.find(i => i.id === id);

	if (!item) {
		// error message
    // (this feels so ugly now, but my brain is too fried to update it to match and we don't really use it with the nav now)
		return res.status(404).send('We were unable to find the item you are looking for. Please try a different item.');
	}
	  res.render('item', {
    pageTitle: `Item #${item.id}`,
    item,
    githubUrl: GITHUB_URL
  });
});

module.exports = router;