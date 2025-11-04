/**routes/list.js
 * Date: 10/19/2025
 * Author: Justin Rybacki
 *
 * Description: Router handling of /list endpoints for the shopping list app.
 *
 */

const express = require('express');
const router = express.Router();

// data array from data.js
const { itemList } = require('../data/data.js');

// middleware for sanitatio and validation
const sanitize = require('../middleware/sanitize');
const validate = require('../middleware/validate')

// GET /list – return JSON items
router.get('/', (req, res) => {
	res.json(itemList);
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

// GET /list/:id – return single item or 404
router.get('/:id', (req, res) => {
	const id = parseInt(req.params.id, 10);
	const item = itemList.find(i => i.id === id);

	if (!item) {
		// error message
		return res.status(404).send('We were unable to find the item you are looking for. Please try a different item.');
	}
	res.json(item);
});

// POST /list – adding new item
//   Required fields: itemName, section
//   Optional: coupon (default false)
router.post(
	'/', 		//path
	sanitize,	//sanitize user data
	validate, 	//validate user data
	(req, res) => {
		const { itemName, section, coupon } = req.body;

		// required feild validation / error response
		if (!itemName || !section) {
			return res
				.status(400)
				.send('One or more fields are missing; please specify both an item name and section.');
		}

		// build new object
		const newItem = {
			id: itemList.length + 1,
			itemName,
			section,
			coupon: typeof coupon === 'boolean' ? coupon : false
		};

		// built object added to itemList in data.js 
		itemList.push(newItem);
		res.status(201).json(newItem); // I think this is the most appropriate response code?
});

module.exports = router;