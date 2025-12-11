/** server.js
 * 
 * Date:    10/19/2025
 * Author:  Justin Rybacki
 *
 * Description: Main entry point for the CollaborCart app.
 *              Adds JSON data parsing and mounts the /list router.
 */

//import all frameworks and resources
const express = require('express');
const app     = express();
const path    = require('path');
const logger  = require('./middleware/logger');

//connect to the database
require('./config/db');

//identify port listening
const PORT = 3000;

// middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// setup views engine and path
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// data for item list and single item
// deprecated, switching to MongoDB
// const { itemList } = require('./data/data.js');

//data import for product items using MongoDB
const Items = require('./models/items');

// load the router /list endpoints
const listRouter = require('./routes/lists');
const apiListRouter = require('./routes/apiList');
app.use('/list', listRouter);
app.use('/api/list', apiListRouter);

// JSON for POST /list route + urlencoding
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

//home page
//http://localhost:3000/
app.get('/home', (req, res) => {
    res.render('index', {
        pageTitle: 'CollaborCart – Home',
        githubUrl: 'https://github.com/Mathiar/'               
    });
});

//about page
//http://localhost:3000/about
app.get("/about", (req, res) => {
    res.send("<h1>About CollaborCart</h1>" +
        "<p>CollaborCart is an app that helps you share your shopping list!</p>" +
        "<p>Justin Rybacki</p>" +
        "<p>Fall 2025</p>"
    );
});

// full list item page 
// (is this reduntant now? Has this been reduntant the entire time? I've confused myself...)
// http://localhost:3000/list
app.get('/list/', (req ,res) => {
    res.render('list', 
    {
     pageTitle: 'CollaborCart - Full List',
     itemList,
     githubUrl: 'https://github.com/Mathiar/'
    });
});

//error handling
app.use((err, req, res, next) => {
    console.error(`[ERROR] ${err.message}`);
    const status = err.status || 500;
    res.status(status).json({ error: err.message });
});

//start the server
app.listen(PORT, () => {
    console.log("You are connected to the CollaborCart server successfully!");
});