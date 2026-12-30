// Tasks 2, 3 and 4: write your code here

const express = require('express');

const books = require('../data/books')
const validateBook = require('../middleware/validateBook')
const router = express.Router();


router.get('/',(req,res)=>{
    const author = req.query.author
    if(author){
        const book = books.filter(b => b.author.toLowerCase().includes(author.toLowerCase()))
        return res.json(book)
    }
    return res.json(books)
})

router.get('/:id', (req, res) => {
    const id = req.params.id
    const book = books.find(b => b.id == id)
    if(!book) return res.status(404).json({message:'Book not found'})
    return res.json(book)
})

router.post('/',validateBook,(req,res)=>{
    const id = books.length ? Math.max(...books.map(b => b.id))+1 : 1
    const newbook = {id,...req.body}
    books.push(newbook)
    return res.status(201).json(newbook)
})

router.put('/:id',validateBook,(req,res)=>{
    const id = req.params.id
    const book = books.find(b=>b.id == id)
    if(!book) return res.status(404).json({message:'Book not found'})
    const {title, author, year} = req.body
    book.title = title
    book.author = author
    book.year = year
    return res.json(book)
})

router.delete('/:id',(req, res)=>{
    const id = req.params.id
    const book = books.find(b=>b.id == id)
    if(!book) return res.status(404).json({message:'Book not found'})
    const index = books.findIndex(b=> b.id == id)
    books.splice(index,1)
    return res.json({message:'Book deleted'})
})

module.exports = router