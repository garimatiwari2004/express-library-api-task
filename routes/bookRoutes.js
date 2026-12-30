// Tasks 2, 3 and 4: write your code here

const express = require("express");
const router = express.Router();

const books = require("../data/books");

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

module.exports = router;
