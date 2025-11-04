/** sanitize.js
 * 
 * Date:    11/3/2025
 * Author:  Justin Rybacki
 *
 * Description: Sanitize user submitte data using 'sanitize-html'
 *              
 */

const sanitizeHtml = require('sanitize-html');

/**
 * sanitize all strings in 'req.body' and 'req.params'
 */
const sanitize = (req, res, next) => {
    //for loop to replace strings to be sanitized
    const cleanObject = obj => {
        for (const key in obj) {
            if (typeof obj[key] === 'string') {
                obj[key] = sanitizeHtml(obj[key]);
            }
        }
    };

    if (req.body) cleanObject(req.body);
    if (req.params) cleanObject(req.params);

    next();
}

module.exports = sanitize;