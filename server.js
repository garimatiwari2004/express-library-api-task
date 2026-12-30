// Tasks 1, 3, 4, 5 and 6: write your code here

const express = require('express');
const app = express();
const port = 3000;
const book = require('./routes/bookRoutes')
const logger = require('./middleware/logger')
const notFound = require('./middleware/notFound')
const errorHandler = require('./middleware/errorHandler')

app.get('/', (req, res) => res.send('Welcome to the Book Server'));

app.use(logger)
app.use(express.json())
app.use('/books',book)
app.use(express.static('public'))
app.get('/crash', (req, res) => {
    throw new Error('Test error')
})
app.use(notFound)
app.use(errorHandler)

app.listen(port, () => console.log(`App listening on port ${port}!`));

module.exports = app