const express = require('express');
const path = require('path');
const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send('Welcome to the Book Server');
});

app.use('/books', bookRoutes);

app.get('/crash', () => {
  throw new Error('Crash test');
});

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
