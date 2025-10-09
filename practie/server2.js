/** server2.js
 * 
 * This requires installing Express NPM module
 * use the npm install express command in the terminal
 * 
 */

//Pulling in any required modules
const express = require('express');
const PORT = 3000;

//Creating and configuring the server
const app = express();

app.get('/', (request, response) => {
    response.send("This is the first customer message from Express wbe server");
});

app.get('/catalog', (request, response) => {
    response.send("<h1>This is a catalog path</h1>");
});

//Starting the server
app.listen(PORT, () => {
    console.log("Server started; running at http://localhost:" + PORT);
});