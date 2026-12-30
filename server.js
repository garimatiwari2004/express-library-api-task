const express = require('express');
const path = require('path');
const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send('Welcome to the Book Server');
});

app.get('/crash', (req, res) => {
  throw new Error('Intentional crash for error handler testing');
});

app.use('/books', bookRoutes);

// Keep these last: unmatched requests become 404s, and errors from earlier
// middleware and routes are converted to consistent JSON responses.
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Book server is running at http://localhost:${PORT}`);
});
