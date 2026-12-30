// Tasks 1, 3, 4, 5 and 6: write your code here
const express = require('express');
const app = express();
app.use(express.json());

app.use('/books', require('./routes/bookRoutes'));
const logger = require('./middleware/logger');
app.use(logger);

const port = 3000;

app.get('/', (req, res) => {
    res.send('Welcome to the Book Server');
});


app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});