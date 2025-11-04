/** validate.js
 * 
 * Date:    11/3/2025
 * Author:  Justin Rybacki
 *
 * Description: Middleware that runs when users create new data
 *              ensures user data has required properties and are complete
 *              
 */

const validateListItem = (req, res, next) => {
    const { itemName, section } = req.body;

    if (!itemName || !section) {
        const error = new Error('One or more data requirements are missing. Please include both an item name and a section.');
        error.status = 400;
        return next(error);
    }

    next();
}

module.exports = validateListItem;