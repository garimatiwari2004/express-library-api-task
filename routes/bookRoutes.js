// Tasks 2, 3 and 4: write your code here
import express from "express";
import books from "../data/books.js"
import validateBook from "../middleware/validateBook.js";
import logger from "../middleware/logger.js";
const router= express.Router();


router.get("/",(req,res)=>
{
    const {author}= req.query;

    if(author)
    {
        const filteredBooks= books.filter((b)=> b.author.toLowerCase().includes(author.toLowerCase()));
        return res.json(filteredBooks);
    }
    else
        return res.json(books);
})


router.get("/:id",(req,res)=>
{
    const id=parseInt(req.params.id);
    const book= books.find((b)=>b.id===id);

    if(!book)
    {
        return res.status(404).json({message:"Book not found"});
    }
    else{
        return res.json({message: "Book found!", book});
    }
})

router.post("/",validateBook, (req,res)=>
{
    const {title,author,year}= req.body;

    const id= books.reduce((max,b)=> Math.max(max,b.id),0)+1;

    const newBook=
    {
        id:id,
        title,
        author,
        year
    }

    books.push(newBook);

    return res.status(201).json({message: "Book added", newBook});
})

router.put("/:id",validateBook, (req,res)=>{
    const {title,author,year}= req.body;

    const id= parseInt(req.params.id);

    const book= books.find((b)=> b.id===id);

    if(!book)
    {
        return res.status(404).json({message:"Book not found"});
    }

    book.title=title;
    book.author=author;
    book.year=year;

    return res.json({message:"Book updated", book});
})

router.delete("/:id",(req,res)=>
{
    const id= parseInt(req.params.id);

    const book= books.find((b)=> b.id===id);

    if(!book)
    {
        return res.status(404).json({message:"Book not found"});
    }
    else{
        const idx= books.findIndex((b)=>b.id===id);
        books.splice(idx,1);
    }

    return res.json({message:"Book deleted", books});
})

export default router;