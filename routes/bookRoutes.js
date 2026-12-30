// Tasks 2, 3 and 4: write your code here

const express = require("express");
const router = express.Router();

const books = require("../data/books");
const validateBook = require("../middleware/validateBook");

let nextId = Math.max(...books.map(book => book.id), 0) + 1;

// GET all books + filter by author
router.get("/", (req, res) => {
    const { author } = req.query;

    let result = [...books];

    if (author) {
        result = result.filter(book =>
            book.author.toLowerCase().includes(author.toLowerCase())
        );
    }

    res.json(result);
});

// GET book by ID
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.json(book);
});

// POST - Add book
router.post("/", validateBook, (req, res) => {
    const newBook = {
        id: nextId++,
        title: req.body.title,
        author: req.body.author,
        year: req.body.year
    };

    books.push(newBook);

    res.status(201).json(newBook);
});

// PUT - Update book
router.put("/:id", validateBook, (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    book.title = req.body.title;
    book.author = req.body.author;
    book.year = req.body.year;

    res.json(book);
});

// DELETE - Remove book
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    books.splice(index, 1);

    res.json({
        message: "Book deleted"
    });
});

module.exports = router;