const express = require("express");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to Book server");
})


app.use("/books", bookRoutes); 

app.listen(3000, () => {
    console.log("Server is working");
})