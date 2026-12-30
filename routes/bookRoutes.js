const express = require('express');
const books = require('../data/books');
const validateBook = require('../middleware/validateBook');

const router = express.Router();

router.get('/', (req, res) => {
  const { author } = req.query;

  if (author) {
    const search = String(author).toLowerCase();
    const filteredBooks = books.filter((book) =>
      book.author.toLowerCase().includes(search)
    );
    return res.json(filteredBooks);
  }

  return res.json(books);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((item) => item.id === id);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  return res.json(book);
});

router.post('/', validateBook, (req, res) => {
  const { title, author, year } = req.body;
  const nextId = books.length > 0 ? Math.max(...books.map((book) => book.id)) + 1 : 1;
  const newBook = { id: nextId, title, author, year };

  books.push(newBook);
  return res.status(201).json(newBook);
});

router.put('/:id', validateBook, (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((item) => item.id === id);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  const { title, author, year } = req.body;
  book.title = title;
  book.author = author;
  book.year = year;

  return res.json(book);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  books.splice(index, 1);
  return res.json({ message: 'Book deleted' });
});

module.exports = router;
