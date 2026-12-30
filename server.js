// Tasks 1, 3, 4, 5 and 6: write your code here
const express = require("express");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/books', bookRoutes);

app.get("/" , (req, res) => {
    res.send("Welocome to the Book Server");
});

app.listen(PORT, () => {
    console.log("Server is Online...");
});