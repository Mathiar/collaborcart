/** items.js
 * 
 * Mongoose schema definition for product item objects
 * 
 * 12/5/2025
 */

//require access to Mongoose library
const mongoose = require('mongoose');

//create schema for pdocut items

const itemSchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true,
    trim: true,
  },
  section: {
    type: String,
    required: true,
    enum: ['produce', 'deli', 'frozen']
  },
  coupon: {
    type: Boolean,
    default: false
  }
}, {
  collection: 'shopping_items' //this doesn't match our class work
							   //but I couldn't figure out where my incorrect referenc was
							   //so I added this specific collection ref 
							   // to fix products not populating ':D
});

module.exports = mongoose.model('Item', itemSchema);