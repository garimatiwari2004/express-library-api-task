const express = require('express');
const router = express.Router();
const books = require('../data/books');
const validateBook = require('../middleware/validateBook');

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

router.post('/', validateBook, (req, res) => {
    const { title, author, year } = req.body;
    const id = createUniqueId();

    const newBook = ({
        id,
        title,
        author, 
        year: Number(year)
    });
    res.status(201).send(newBook);
});

router.put('/:id', validateBook, (req, res) => {
    const id = Number(req.params.id);
    const { title, author, year } = req.body;

    const index = books.findIndex(p => p.id === id);
    if (index === -1) res.status(404).json({ "message": "Book not found" });
    
    books[index] = [
        id,
        title,
        author,
        Number(year)
    ];

    res.send(books[index]);
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(p => p.id === id);
    if (index === -1) res.status(404).json({ "message": "Book not found" });

    books.splice(index, 1);
    res.json({ "message": "Book deleted" });
});

module.exports = router;


function createUniqueId() {
    let id = Math.floor(Math.random() * 100);
    while (books.find(p => p.id === id)) {
        id = Math.floor(Math.random() * 100);
    }

    return id;
}