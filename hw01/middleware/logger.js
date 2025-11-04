/** logger.js
 * 
 * Date:    11/3/2025
 * Author:  Justin Rybacki
 *
 * Description: Adds logging functonality to app, using built-in Node.js fs.
 *              
 */

// Node.s fs module access
const fs = require('fs');
const path = require('path');

// Grant path access
const logFilePath = path.resolve(__dirname, '..', 'logs', 'request.log');

/**
 * Application logger
 * @param {object} req Express request object
 * @param {object} res Express request object
 * @param {function} next Pass to next middleware
 */
const logger = (request, response, next) => {
    const timestamp = new Date().toISOString();
    const method = request.method;
    const urlPath = request.originalUrl;

    //create the output string
    const opString = "REQ: " + timestamp + " || " + method + " || " + urlPath + "\n";

    //append output string to requests.log
    fs.appendFile(logFilePath, opString, (error) => {
        if(error) {
            console.error("Error writing to requests.log: ", error);
        }
    });

    next();
}

module.exports = logger;