const port = 3000;
const express = require('express');
const app = express();
const booksRoute = require('./routes/bookRoutes');

app.use('/books', booksRoute);

app.get('/', (req, res) => {
    res.send('Welcome to the Book Server');
});

app.listen(port, () => {
    console.log('Server is runnning');
});