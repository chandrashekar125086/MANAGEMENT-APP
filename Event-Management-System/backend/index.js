require('dotenv').config(); // MUST be at the top
const express = require("express");
const mongoose = require("mongoose");
const eventRoute = require("./controller/eventRoute");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

mongoose.set("strictQuery", true);

// Add a fallback or check if the URL exists
const mongoURI = process.env.MONGO_URL;

if (!mongoURI) {
    console.error("ERROR: MONGO_URL is not defined in .env file!");
    process.exit(1);
}

mongoose.connect(mongoURI);
var db = mongoose.connection;
db.on("open", () => console.log("Connected to DB"));
db.on("error", (err) => console.log("Error occurred:", err));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(cors());

app.use('/eventRoute', eventRoute);

app.listen(4000, () => {
    console.log("Server started at 4000");
});