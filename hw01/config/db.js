/** db.js
* contains connection info for Express Service
*
**/
// requirements
const mongoose = require('mongoose');
require('dotenv').config();

// grab all data from our local .env file at the root of project
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Atlas connection successful!"))
    .catch(error => console.log("There was a DB problem: ", error));