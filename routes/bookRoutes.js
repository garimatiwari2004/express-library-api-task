// Tasks 2, 3 and 4: write your code here
const express = require('express');
const books = require('../data/books.js');
const validateBook = require('../middleware/validateBook');
const router = express.Router();

router.get('/', (req, res) => {
    const author = req.query.author;

    if (author) {
        const filteredBooks = books.filter(p =>
            p.author.toLowerCase().includes(author.toLowerCase())
        );

        return res.json(filteredBooks);
    }

    res.json(books);
});

router.get('/:id', (req, res) => {
    const id = req.params.id;

    const book = books.find(p => p.id === Number(id));

    if (!book) {
        return res.status(404).json({
            message: "Book Not Found!!"
        });
    }

    res.json(book);
});

router.post('/',validateBook, (req, res) => {
   const { title, author, year } = req.body;

    const newBook = {
        id: books.length > 0
            ? Math.max(...books.map(book => book.id)) + 1
            : 1,
        title,
        author,
        year
    };

    books.push(newBook);

    res.status(201).json(newBook);
});

router.put('/:id',validateBook, (req, res) => {
    const id = Number(req.params.id);

    const book = books.find(book => book.id === id);

    if (!book) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    const { title, author, year } = req.body;

    book.title = title;
    book.author = author;
    book.year = year;

    res.json(book);
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    books.splice(index, 1);

    res.json({
        message: 'Book deleted'
    });
});

module.exports = router;