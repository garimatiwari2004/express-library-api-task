// Tasks 1, 3, 4, 5 and 6: write your code here

const express = require('express');
const app = express();

const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

app.use(express.json());
app.use(logger);

app.use(express.static('public'));

app.use('/books', require('./routes/bookRoutes'));

app.get('/', (req, res) => {
    res.send('Welcome to the Book Server');
});

app.get('/crash', (req, res, next) => {
    const error = new Error('Something went wrong!');
    error.status = 500;
    next(error);
});

app.use(notFound);
app.use(errorHandler);

const port = 3000;

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});
