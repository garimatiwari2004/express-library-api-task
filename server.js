const express=require('express');
const path=require('node:path');
const bookRoutes=require('./routes/bookRoutes');
const logger=require('./middleware/logger');
const notFound=require('./middleware/notFound');
const errorHandler=require('./middleware/errorHandler');

const app=express();

app.use(logger);
app.use(express.json());

app.get('/', (req, res) => {
  res.send("Welcome to the Book Server!!!");
});

app.use(express.static(path.join(__dirname, 'public')));
app.use('/books', bookRoutes);

app.get('/crash', (req, res) => {
  throw new Error('Something went wrong');
});

app.use(notFound);
app.use(errorHandler);

app.listen(3000, () => {
  console.log('Server is running....!!!');
});
