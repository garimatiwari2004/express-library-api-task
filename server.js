// Tasks 1, 3, 4, 5 and 6: write your code here

const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const path = require("path"); 
const express = require("express");
const bookRoutes = require("./routes/bookRoutes");
const logger = require("./middleware/logger");

const app = express();

app.use(logger);          
app.use(express.json());  
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.send("Welcome to Book server");
})


app.use("/books", bookRoutes); 

app.get("/crash", (req, res) => {
  throw new Error("Something went wrong");
});

app.use(notFound);
app.use(errorHandler);

app.listen(3000, () => {
    console.log("Server is working");
})