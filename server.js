// Tasks 1, 3, 4, 5 and 6: write your code here

const express = require('express');
const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use(express.static('public'));
app.use('/books', bookRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to the Book Server');
});

app.get('/crash', (req, res) => {
    throw new Error('Something went wrong!');
});

app.use(notFound);
app.use(errorHandler);


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
