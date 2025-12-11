# Project: CS233W Homework 1,2 "CollaborCart"
## Author: Justin Rybacki
### Date: 11/19/2025

# Project Description
*CollaborCart is a small full-stack web app that lets users share a shopping list.*
*It demonstrates:*
- Express routing & middleware
- EJS templating for dynamic HTML pages
- express-validator for server side validation
- sanitize-html for input sanitzation
- Clear separation of data/, routs/, middleware/, views/, public/
- Form input for data creating and deleting
- Updated to support MongoDB

# Dependancies:
- [ ] Node.js (use npm init, then npm node.js)
- [ ] Express.js (use npm install express)
- [ ] MongoDB (npm install mongodb)

# Instructions:
- Run the server.js (using command: node server.js)
- You should get this message if the server is running
  "You are connected to the CollaborCart server successfully!"
- View an inventory list of shopping data
- Search for items based on categories
- Add new inventory items with POST command (see notes on testing)

# MongoDB Support Added

- Data storage moved from the in-memory array to MongoDB (Atlas) using Mongoose.

## Schema (Mongoose)
- Model: `Item`
- Fields:
  - `itemName` — String, required
  - `section`  — String, required; enum: `produce`, `deli`, `frozen`
  - `coupon`   — Boolean, default: `false`
- The schema intentionally does not include a numeric `id` field. MongoDB documents use `_id` (ObjectId). Route handlers map `_id` → `id` (string) so the existing EJS views continue to work unchanged.

## API Endpoints

### Base URL
`http://localhost:3000/api/list`

### Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/list` | Returns all list items as JSON |
| GET | `/api/list/:itemId` | Returns a single item by ID |
| POST | `/api/list` | Creates a new list item |
| PUT | `/api/list/:itemId` | Updates an existing item |
| DELETE | `/api/list/:itemId` | Deletes an item |

### Testing the API

Use Thunder Client  or any REST client to test: 

1. **GET all items**:  `GET http://localhost:3000/api/list`
2. **GET filtered items**: `GET http://localhost:3000/api/list?section=frozen`
3. **GET single item**: `GET http://localhost:3000/api/list/: itemId`
4. **POST new item**: `POST http://localhost:3000/api/list`
   - Body (JSON): `{"itemName": "milk", "section": "deli", "coupon": false}`
5. **PUT update item**: `PUT http://localhost:3000/api/list/:itemId`
   - Body (JSON): `{"itemName": "skim milk", "section": "deli", "coupon": true}`
6. **DELETE item**: `DELETE http://localhost:3000/api/list/:itemId`

# Test
## Functional
- GET  /home                     → returns template view of web app name & description
- GET  /list                     → returns all product items (7 default)
- GET  /list/3                   → returns a single item template view, such as the “sliced turkey” object
- GET  /list/search?section=deli → returns JSON items 3 & 4
- GET  /list/search?coupon=true  → returns JSON items 1,5,6
- POST /list  (valid body)       → 201 + new item, itemList length increments
- POST /list  (missing itemName) → 400 + JSON error message
- GET  /list/add                 → returns template view form to add new products
- GET  /list/delete              → returns HTML view of web app to delete existing products
- GET  /errors                   → on page template view displaying errors adding or deleting products
- GET  /nonexistent              → 404 (handled by router)
- GET  /randompath               → 404 (handled by central error handler)


### Notes on testing POST
- The assignment’s sample POST request uses the property name listItem. The actual API expects itemName. The POST works only when the JSON payload contains itemName. Example of wokring fetch POST below:

fetch('http://localhost:3000/list', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    itemName: 'choco taco',
    section: 'frozen',
    coupon: false
  })
})
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));

# Templated Pages Testing

**Home page** – `http://localhost:3000/home`  
   - Header logo links back to `/home`.  
   - Footer shows the current year and a working GitHub link.
   - Styling from /public/styles/styles.css

**Full list** – `http://localhost:3000/list/`  
   - All items from `data/data.js` appear.  
   - Cards are coloured by `section` (produce / deli / frozen).  
   - Items with `coupon:true` display a scissors icon and the text “clip coupon”.
   - Styling from /public/styles/styles.css

**Single item** – `http://localhost:3000/list/<id>` (e.g., `/list/1`)  
   - Shows ID, name, section, and coupon status.  
   - Button that returns to `/list/`.
   - Styling from /public/styles/styles.css

   **Add item** – `http://localhost:3000/list/add`
   - Form to add items
   - Requires name, and section
   - Coupon boolean optional
   - Errors view if data submission is invalid

   **Delete item** – `http://localhost:3000/list/delete`
   - Form to delete items
   - Radio list of all existing items
   - Can only select one item for deletion at a time
   - Errors view if data submission is invalid

# Middleware Order
1. **express.json()** – parses JSON bodies.
2. **logger** – writes a JSON line to `logs/request.log`.
3. **router‑level middleware** (`sanitize`, `validate`) – runs only on the POST /list route.
4. **Route handler** – performs the business logic.
5. **central error handler** – catches any `next(err)` or uncaught exceptions.

# Valid routes: 
+ http://localhost:3000/home/
+ http://localhost:3000/lists/
+ http://localhost:3000/lists/[item ID]
+ http://localhost:3000/lists/add
+ http://localhost:3000/lists/delete
+ http://localhost:3000/lists/search/?section=[category name]
