const express=require('express');
const books=require('../data/books');
const validateBook=require('../middleware/validateBook');

const router=express.Router();

router.get('/', (req, res) => {
  const author=req.query.author;
  if(author){
    const searchText=String(author).toLowerCase();
    const matchingBooks=books.filter((book) =>
      book.author.toLowerCase().includes(searchText)
    );
    return res.json(matchingBooks);
  }
  res.json(books);
});

router.get('/:id', (req, res) => {
  const id=Number(req.params.id);
  const book=books.find((item) => item.id === id);
  if (!book) {
    return res.status(404).json({ message:'Book not found'});
  }
  res.json(book);
});

router.post('/', validateBook, (req, res) => {
  const nextId = books.length ? Math.max(...books.map((book) => book.id)) + 1 : 1;
  const newBook = {
    id: nextId,
    title: req.body.title,
    author: req.body.author,
    year: req.body.year,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

router.put('/:id', validateBook, (req, res) => {
  const id=Number(req.params.id);
  const book=books.find((item) => item.id === id);

  if (!book) {
    return res.status(404).json({ message:'Book not found'});
  }

  book.title=req.body.title;
  book.author=req.body.author;
  book.year=req.body.year;
  res.json(book);
});

router.delete('/:id', (req, res) => {
  const id=Number(req.params.id);
  const bookIndex=books.findIndex((item) => item.id === id);
  if (bookIndex === -1) {
    return res.status(404).json({ message:'Book not found'});
  }
  books.splice(bookIndex, 1);
  res.json({ message:'Book deleted' });
});

module.exports = router;
