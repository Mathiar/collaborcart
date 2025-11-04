# Project: CS233W Homework 1,2 "CollaborCart"
## Author: Justin Rybacki
### Date: 10/25/2025

*Description: Homework assignment for week 1 & 2 of Fall 2025, creating a shopping list sharing app.*

# Dependancies:
- [ ] Node.js (use npm init, then npm node.js)
- [ ] Express.js (use npm install express)

# Instructions:
- Run the server.js (using command: node server.js)
- You should get this message if the server is running
  "You are connected to the CollaborCart server successfully!"
- View an inventory list of shopping data
- Search for items based on categories
- Add new inventory items with POST command (see notes on testing)

# Test
## Functional
- GET  /list                     → returns all 7 items
- GET  /list/3                   → returns the “sliced turkey” object
- GET  /list/search?section=deli → returns items 3 & 4
- GET  /list/search?coupon=true → returns items 1,5,6
- POST /list  (valid body)       → 201 + new item, itemList length increments
- POST /list  (missing itemName) → 400 + JSON error message
- GET  /nonexistent               → 404 (handled by router)
- GET  /randompath                → 404 (handled by central error handler)

# Middleware Order
1. **express.json()** – parses JSON bodies.
2. **logger** – writes a JSON line to `logs/request.log`.
3. **router‑level middleware** (`sanitize`, `validate`) – runs only on the POST /list route.
4. **Route handler** – performs the business logic.
5. **central error handler** – catches any `next(err)` or uncaught exceptions.

# Notes on testing POST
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

# Valid routes: 
+ http://localhost:3000/
+ http://localhost:3000/about/
+ http://localhost:3000/lists/
+ http://localhost:3000/lists/[item ID]
+ http://localhost:3000/lists/search/?section=[category name]
