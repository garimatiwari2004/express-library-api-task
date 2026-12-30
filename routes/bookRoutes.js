const express = require('express');
const books = require('../data/books');
const validateBook = require('../middleware/validateBook');

const router = express.Router();

router.get('/', (req, res) => {
  if (req.query.author) {
    const authorText = req.query.author.toLowerCase();
    const filteredBooks = books.filter((book) =>
      book.author.toLowerCase().includes(authorText)
    );
    return res.json(filteredBooks);
  }

  res.json(books);
});

router.get('/:id', (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.json(book);
});

router.post('/', validateBook, (req, res) => {
  const highestId = books.reduce((highest, book) => Math.max(highest, book.id), 0);
  const newBook = {
    id: highestId + 1,
    title: req.body.title,
    author: req.body.author,
    year: req.body.year,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

router.put('/:id', validateBook, (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  book.title = req.body.title;
  book.author = req.body.author;
  book.year = req.body.year;
  res.json(book);
});

router.delete('/:id', (req, res) => {
  const bookIndex = books.findIndex(
    (item) => item.id === Number(req.params.id)
  );

  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  books.splice(bookIndex, 1);
  res.json({ message: 'Book deleted' });
});

module.exports = router;
