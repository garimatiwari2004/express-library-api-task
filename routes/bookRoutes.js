// Tasks 2, 3 and 4: write your code here
const express=require('express')
const router=express.Router()
const { books }=require('../data/books.js')
const validateBook = require('../middleware/validateBook')


router.get('/',(req,res)=>{
    const author=req.query.author
    if(!author){
        res.status(200).json(books)
    }
    else{
        const book=books.find((b)=>b.author.toLowerCase()===author.toLowerCase())
        if(!book){
            return res.status(404).json({"error":"Book Not Found"})
        }

        return res.status(200).json(book)
    }
})

router.get('/:id',(req,res)=>{
    const id=parseInt(req.params.id)
    const book=books.find((b)=>b.id===id)

    if(!book){
        return res.status(404).json({ "message": "Book not found" });
    }
    res.status(200).json(book)
})

router.post('/',validateBook,(req,res)=>{
    const {title,author,year} = req.body
    if(!title || !author || !year){
        return res.status(400).json({"error":"Invalid Input"})
    }

    let id=Number(books[books.length - 1].id);
    id++
    books.push({id,title,author,year})
    res.status(201).json({"Message":"Book Created","Record":books})
})

router.put('/:id',validateBook,(req,res)=>{
    const id=parseInt(req.params.id)
    const {title,author,year} = req.body

    const book=books.find((b)=>b.id===id)
    if(!book){
        return res.status(404).json({"error":"Book Not Found"})
    }

    Object.assign(book,{id,title,author,year})
    res.status(200).json({books})
})

router.delete('/:id',(req,res)=>{
    const id=Number(req.params.id)
    const idx=books.findIndex((b)=>b.id===id)

    if(idx===-1){
        return res.status(400).json({"error":"Invalid Book Id"})
    }

    books.splice(idx,1)
    res.status(200).json({ "message": "Book deleted" });
})

module.exports = router