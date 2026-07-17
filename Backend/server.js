//start the server

//load environment variables
//start the server


//import dotenv
const dotenv = require("dotenv");

dotenv.config({ path: "./config/config.env" });

//import the app
const app = require("./app");
const connectDatabase = require("./db");


//connect to database
connectDatabase();

//start the server
const server = app.listen(process.env.PORT,() => {
    console.log(`Server is running on port ${process.env.PORT}`);
});

