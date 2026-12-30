// Tasks 1, 3, 4, 5 and 6: write your code here


const express = require("express");
const app = express();

const bookRoutes = require("./routes/bookRoutes");
const logger = require("./middleware/logger");

app.use(express.json());

app.use(logger);

app.use("/books", bookRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to the Book Server");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
