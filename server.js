const express = require('express');
const path = require("path");
const app = express();

const booksRoute = require('./routes/bookRoutes');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');


app.use(logger);
app.use('/books', booksRoute);

app.use(express.static(path.join(__dirname, "public")));

app.get('/', (req, res) => {
    res.send('Welcome to the Book Server');
});

app.get('/crash', (req, res) => {
    throw new Error('Something went wrong on the server!');
});

app.use(notFound);
app.use(errorHandler);

app.listen(3000, () => {
    console.log('Server is runnning');
});