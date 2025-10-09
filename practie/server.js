/** server.js
 * Date: 10/2/2025
 * Author: Justin Rybacki
 * 
 * Description: Server file, practicing node.js for "Collabor Cart" shopping app!
 */

//Pulling in any required modules
const http = require('http');
const PORT = 3000;

//Creating and configuring the server
const server = http.createServer((request, repsonse) => {
    //define how the server reponse to various requests
    if (request.url === '/' && request.method === "GET") {
        //if users visit the "home page" addres for our site using the GET reqest
        repsonse.writeHead(200, { "Content-type": "text/plain" });
        repsonse.end("You are connected to the server - yay!");
    }
    else {
        response.writeHead(404, { "Content-type": "text/plain" });
        response.end("Sorry, the reosurce you tried is not available at this time. Please try again later, or a different resource.");
    }
})

//Starting the server
server.listen(PORT, () => {
    console.log("Server is running succesfully and you are connected; running at http://localhost:" + PORT);
});