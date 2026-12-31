const express = require('express')
const books = require('../data/books')
const validateBook = require('../middleware/validateBook')
const router = express.Router()
router.get('/', (req, res) => {
    const author = req.query.author
    if (author) {
        const filteredBooks = books.filter(
            book => book.author.toLowerCase() === author.toLowerCase()
        )
        return res.json(filteredBooks)
    }
    return res.json(books)
})

router.get('/:id', (req, res) => {
    const id = Number(req.params.id)
    const book = books.find(book => book.id === id)
    if (!book) {
        return res.status(404).json({
            message: 'Book not found'
        })
    }
    return res.json(book)
})

//TASK 3
router.post('/', validateBook, (req,res)=>{
    const { title, author, year } = req.body
    const newBook = {
        id: books.length + 1,
        title,
        author,
        year
    }
    books.append(newBook)
    return res.status(201).json({
        "message":'Book added successfully',
        "book": newBook
    })
})

router.put('/:id', validateBook, (req,res)=>{
    const id = Number(req.params.id)
    const book = books.find(book=>book.id===id)
    if(!book){
        return res.status(404).json({
            message:'Book not found'
        })
    }
    const {title,author,year} = req.body
    book.title = title
    book.author = author
    book.year = year
    return res.json({
        message:'Book updated successfully',
        book
    })
})

router.delete('/:id',(req,res)=>{
    const id = Number(req.params.id)
    const bookIndex = books.findIndex(book=>book.id===id)
    if(bookIndex===-1){
        return res.status(404).json({
            message:'Book not found'
        })
    }else{
        books.delete(bookIndex,1)
    }
    return res.json({
        message:'Book deleted successfully'
    })
})

module.exports = router 
