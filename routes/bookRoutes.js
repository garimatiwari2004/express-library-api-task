// Tasks 2, 3 and 4: write your code here
const express = require('express')
const router = express.Router()
const books = require('../data/books')


router.get('/',(req,res)=>{
  const author = req.query.author

  if(author===undefined || author==""){
    return res.status(200).json({
      mssg : 'Books fetched successfully',
      books : books 
    })
  }

  const arr = books.filter((e)=>e.author.toLowerCase()===author.toLowerCase())
  if(arr.length>0){
    return res.status(200).json({
      mssg : 'Data fetched successfully',
      book : arr
    })
  }

  res.status(400).json({
    mssg : 'No author found'
  }) 
})


router.get('/:id',(req,res)=>{
  const id = Number(req.params.id) 
  const arr = books.find((e)=>e.id===id)
  if(arr!==undefined){
    return res.status(200).json({
      mssg : 'Book with given id found',
      book : arr 
    })
  }

  res.status(404).json({
    mssg : 'Requested book doesnt exists'
  })
})



module.exports = router