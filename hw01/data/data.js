/** data.js
 * Date: 10/19/2025
 * Author: Justin Rybacki
 * 
 * Description: Shopping list array of objects for export.
 *
 *   
 */

const itemList = [
	{
		id: 1,
		itemName: "grapes",
		section: "produce",
		coupon: true
	},
	{
		id: 2,
		itemName: "garlic",
		section: "produce",
		coupon: false
	},
	{
		id: 3,
		itemName: "sliced turkey",
		section: "deli",
		coupon: false
	},
	{
		id: 4,
		itemName: "smoked gouda",
		section: "deli",
		coupon: false
	},
	{
		id: 5,
		itemName: "ice cream",
		section: "frozen",
		coupon: true
	},
	{
		id: 6,
		itemName: "potstickers",
		section: "frozen",
		coupon: true
	},
	{
		id: 7,
		itemName: "vegetable mix",
		section: "frozen",
		coupon: false
	}
];

// export the array
module.exports = { itemList };