/** server.js
 * Date: 10/2/2025
 * Author: Justin Rybacki
 * 
 * Description: Server file, for node.js shopping app "Collabor Cart".
 */

//import all frameworks and resources
const express = require ('express');
const app = express();

//identify port listening
const PORT = 3000;

//define routing
//homepage
app.get("/", (req, res) =>{
    const now = new Date().toLocaleString(); //to get users date and time
    res.send(`
        <h1>CollaborCart</h1>
        <p>The current date and time is: ${now} </p>` //display user current date & time
    );
})

//about
//http://localhost:3000/about
app.get("/about", (req, res) => {
    res.send("<h1>About CollaborCart</h1>" +
        "<p>CollaborCart is an app that helps you share your shopping list!</p>" +
        "<p>Justin Rybacki</p>" + 
        "<p>Fall 2025</p>");
})

//star the server
app.listen(PORT, () => {
    console.log("You are connected to the CollaborCart server successfully!");
})