const express = require('express')
const router = express.Router()
const books = require('../data/books.js')
const validateBook = require('../middleware/validateBook.js')

router.get('/', (req, res) => {
  res.json(books)
});

router.get('/', (req, res) => {
    const { author } = req.query;
    if (author) {
      const filteredBooks = books.filter(book => book.author.toLowerCase() === author.toLowerCase());
      res.json(filteredBooks);
    } else {
      res.json(books);
    }
});

router.get('/:id', (req, res) => {
    const { id } = req.params;
    const book = books.find(book => book.id === parseInt(id));
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
});


router.post('/', validateBook, (req, res) => {
    const { title, author, year } = req.body;
    const newBook = {
      id: books.length + 1,
      title,
      author,
      year
    };
    books.push(newBook);
    res.status(201).json(newBook);
});

router.put('/:id', validateBook, (req, res) => {
    const { id } = req.params;
    const { title, author, year } = req.body;
    const book = books.find(book => book.id === parseInt(id));
    if (book) {
      book.title = title || book.title;
      book.author = author || book.author;
      book.year = year || book.year;
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
});

router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const index = books.findIndex(book => book.id === parseInt(id));
    if (index !== -1) {
      books.splice(index, 1);
      res.json({ message: 'Book deleted' });
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
});

module.exports = router