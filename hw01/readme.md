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
- "You are connected to the CollaborCart server successfully!"
- View an inventory list of shopping data
- Search for items based on categories
- Add new inventory items with POST command (see notes on testing)

# Notes on testing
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
