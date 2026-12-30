const port = 3000;
const express = require('express');
const app = express();
const booksRoute = require('./routes/bookRoutes');
const logger = require('./middleware/logger');

app.use(logger);
app.use('/books', booksRoute);

app.get('/', (req, res) => {
    res.send('Welcome to the Book Server');
});

app.listen(port, () => {
    console.log('Server is runnning');
});