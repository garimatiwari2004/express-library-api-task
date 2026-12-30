const express = require('express');
const router = express.Router();
const books = require('../data/books');

router.use(express.json());

router.get('/', (req, res) => {
    const { author } = req.query;
    let result = books;
    if (author !== undefined) {
        result = books.filter(p => p.author.toLocaleLowerCase().includes(author.toLocaleLowerCase()));
    }
    res.json(result);
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(p => p.id === id);
    
    if (index === -1) res.status(404).json({ "message": "Book not found" });
    res.json(books[index]);
});

module.exports = router;