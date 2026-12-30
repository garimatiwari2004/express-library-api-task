// Tasks 2, 3 and 4: write your code here
const express=require('express');
const router=express.Router();
const books=require('../data/books');
const validateBook =require('../middleware/validateBook');
// router.get('/',(req,res)=>{
//     res.json(books);
// })
router.get('/',(req,res)=>{
    const auth=req.query.author;
    if(auth){
        const result=books.filter((book)=>book.author.toLowerCase().includes(auth.toLowerCase()));
        return res.json(result);
    }
    res.json(books);
});
router.get('/:id',(req,res)=>{
    const id =Number(req.params.id);
    const book=books.find((b)=>b.id===id);
    if(!book){
        return res.status(404).json({message:"Book not found"})
    }
    res.json(book);
});
router.post('/',validateBook,(req,res)=>{
    const newBook={
        id:books.length+1,
        title:req.body.title,
        author:req.body.author,
        year:req.body.year
    };
    books.push(newBook);
    res.status(201).json(newBook);
})
router.put('/:id',validateBook,(req,res)=>{
    const id=Number(req.params.id);
    const book=books.find((b)=>b.id===id);
    if(!book){
        return res.status(404).json({message:"Book not found"});
    }
    book.title=req.body.title;
    book.author=req.body.author;
    book.year=req.body.year;
    res.json(book);
});
router.delete('/:id',(req,res)=>{
    const id = Number(req.params.id);
    const ind=books.findIndex((b)=>b.id===id);
    if(ind===-1){
        return res.status(404).json({message:"Book not found"});
    }
    books.splice(ind,1);
    res.json({message:"Book deleted successfully"});
});
module.exports=router;