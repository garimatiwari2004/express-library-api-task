const express = require('express');
const app = express();
const port = 3000;

const logger = require('./middleware/logger.js');
const notFound = require('./middleware/notFound.js');
const bookRoutes = require('./routes/bookRoutes.js');
const errorHandler = require('./middleware/errorHandler.js');

app.use(express.static('public'));
app.use(express.json());

app.use(logger);
app.use('/books', bookRoutes);

app.get('/', (req, res) => {
    res.send('welcome to the book server!');
});

app.use(errorHandler);
app.use(notFound);
app.get('/crash', errorHandler, (req, res) => {
    throw new Error('Server crash test');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});