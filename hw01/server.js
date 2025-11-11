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

//identify port listening
const PORT = 3000;

// setup public path
app.use(express.static(path.join(__dirname,'public')));

// setup views path
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// data for item list and single item
const { itemList } = require('./data/data.js');

// load the router /list endpoints
const listRouter = require('./routes/lists');

// JSON for POST /list route
app.use(express.json());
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
// http://localhost:3000/list
app.get('/list/', (req ,res) => {
    res.render('list', 
    {
     pageTitle: 'CollaborCart - Full List',
     itemList,
     githubUrl: 'https://github.com/Mathiar/'
    });
});

// single item page
// http://localhost:3000/list/<Item ID>
app.get('/list/:id', (req, res, next) => {
    const id =  parseInt(req.params.id, 10);
    const item = itemList.find(i => i.id === id);

    if (!item) {
        const err = new Error('Unable to find item');
        err.status = 404;
        return next(err);
    }

    res.render('item', {
        pageTitle: `Item #${item.id}`,
        item, 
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