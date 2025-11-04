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
const logger  = require('./middleware/logger');

//identify port listening
const PORT = 3000;

// load the router /list endpoints
const listRouter = require('./routes/lists');

// JSON for POST /list route
app.use(express.json());
app.use(logger);

//home page
app.get("/", (req, res) =>{
    const now = new Date().toLocaleString(); //to get users date and time
    res.send(`
        <h1>CollaborCart</h1>
        <p>The current date and time is: ${now} </p>` //display user current date & time
    );
})

//about page
//http://localhost:3000/about
app.get("/about", (req, res) => {
    res.send("<h1>About CollaborCart</h1>" +
        "<p>CollaborCart is an app that helps you share your shopping list!</p>" +
        "<p>Justin Rybacki</p>" +
        "<p>Fall 2025</p>");
})

// mount the list router at the /list base path
app.use('/list', listRouter);

//error handling
app.use((err, req, res, next) => {
    console.error(`[ERROR] ${err.message}`);
    const status = err.status || 500;
    res.status(status).json({
        error: err.message,
    });
});

//start the server
app.listen(PORT, () => {
    console.log("You are connected to the CollaborCart server successfully!");
});