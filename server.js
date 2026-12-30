// Tasks 1, 3, 4, 5 and 6: write your code here
const express = require("express");
const logger = require('./middleware/logger');
const bookRoutes = require("./routes/bookRoutes");
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

app.use(express.static(path.join(__dirname, 'public')));
app.use('/books', bookRoutes);

app.get('/crash', (req, res) => {
  throw new Error('Something went wrong!');
});

app.use(notFound);
app.use(errorHandler);

app.get("/" , (req, res) => {
    res.send("Welocome to the Book Server");
});

app.listen(PORT, () => {
    console.log("Server is Online...");
});