const express = require('express');
const books = require('../data/books');
const validateBook = require('../middleware/validateBook');

const router = express.Router();

router.get('/', (req, res) => {
  const author = req.query.author;

  if (typeof author !== 'string' || author.length === 0) {
    return res.json(books);
  }

  const search = author.toLowerCase();
  const matches = books.filter((book) => book.author.toLowerCase().includes(search));
  return res.json(matches);
});

router.get('/:id', (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  return res.json(book);
});

router.post('/', validateBook, (req, res) => {
  const nextId = books.reduce((highest, book) => Math.max(highest, book.id), 0) + 1;
  const book = {
    id: nextId,
    title: req.body.title,
    author: req.body.author,
    year: req.body.year,
  };

  books.push(book);
  return res.status(201).json(book);
});

router.put('/:id', validateBook, (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  book.title = req.body.title;
  book.author = req.body.author;
  book.year = req.body.year;
  return res.json(book);
});

router.delete('/:id', (req, res) => {
  const index = books.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  books.splice(index, 1);
  return res.json({ message: 'Book deleted' });
});

module.exports = router;
