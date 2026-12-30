// Tasks 2, 3 and 4: write your code here
const express = require("express");
const books = require("../data/books");
const validateBook = require("../middleware/validateBook");

const router = express.Router();

router.get("/", (req, res) => {
    const author = req.query.author;

    if(author) {
        const result = books.filter((book)=> {
            return book.author.toLowerCase().includes(author.toLocaleLowerCase())
        });

        return res.json(result);
    }

    res.json(books);
})


router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find((b) => b.id === id);

    if(!book) {
        return res.status(404).json({message: "Book not found"});
    }

    res.json(book);
})

router.post("/", validateBook, (req, res) => {
    const {title, author, year} = req.body;

    const newId = books.length ? Math.max(...books.map((b)=>b.id)) + 1 : 1;

    const newBook  = {id: newId, title, author, year};

    books.push(newBook);

    res.status(201).json(newBook);
})

router.put("/:id", validateBook, (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  const { title, author, year } = req.body;
  book.title = title;
  book.author = author;
  book.year = year;

  res.json(book);
});


router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  books.splice(index, 1);
  res.json({ message: "Book deleted" });
});


module.exports = router;