// Tasks 2, 3 and 4: write your code here
const books = require("../data/books");
const express = require("express");
const router = express.Router();

router.get('/', (req, res) => {
    const { author } = req.query;

    if(author){
        const filtered = books.filter(b => b.author.toLowerCase() === author.toLowerCase());

        return res.json(filtered);
    }
    
    res.json(books);
}
);

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);

    const book = books.find(b => b.id === id);

    if(!book){
        res.status(404).json('{ "message": "Book not found" }');
    }

    res.json(book);
});

module.exports = router;