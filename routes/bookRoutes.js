// Tasks 2, 3 and 4: write your code here
const express = require('express');
const router = express.Router();

const books = require('../data/books');
const validateBook = require('../middleware/validateBook');

router.get('/', (req, res) => {
    const author = req.query.author;

    if (author) {
        const filteredBooks = books.filter(book =>
            book.author.toLowerCase().includes(author.toLowerCase())
        );

        return res.json(filteredBooks);
    }

    res.json(books);
});

// GET book by ID
router.get('/:id', (req, res) => {
    const id = Number(req.params.id);

    const book = books.find(book => book.id === id);

    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    res.json(book);
});

// POST a new book
router.post('/', validateBook, (req, res) => {
    const newBook = {
        id: books.length > 0
            ? Math.max(...books.map(book => book.id)) + 1
            : 1,
        title: req.body.title,
        author: req.body.author,
        year: req.body.year
    };

    books.push(newBook);

    res.status(201).json(newBook);
});


router.put('/:id', validateBook, (req, res) => {
    const id = Number(req.params.id);

    const book = books.find(book => book.id === id);

    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    book.title = req.body.title;
    book.author = req.body.author;
    book.year = req.body.year;

    res.json(book);
});


router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);

    const bookIndex = books.findIndex(book => book.id === id);

    if (bookIndex === -1) {
        return res.status(404).json({ message: 'Book not found' });
    }

    books.splice(bookIndex, 1);

    res.json({ message: 'Book deleted' });
});


module.exports = router;