// Tasks 2, 3 and 4: write your code here
const express = require('express')
const router = express.Router()
const books = require('../data/books')
const validateBook = require('../middleware/validateBook')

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

router.post('/',validateBook,(req,res)=>{
  const { title , author , year } = req.body 
  const id = books[books.length-1].id+1

  if(title!="" && title!==undefined && author!="" && author!==undefined && year!==undefined){
    const arr = {
      id : id ,
      title : title ,
      author : author,
      year : Number(year)
    }

    books.push(arr)
    return res.status(201).json({
      mssg : 'Book added successfully',
      book : arr 
    })
  }

  res.status(404).json({
    mssg : 'Cant add book'
  })
})


router.put('/:id',validateBook,(req,res)=>{
  const id = Number(req.params.id)

  const idx = books.findIndex((e)=>e.id===id)
  if(idx===-1){
    return res.status(404).json({
      mssg : 'Cant update book details , id doesnt exists'
    })
  }

  const {title,author,year} = req.body
  if(title!=="" && title!==undefined && author!="" && author!==undefined && year!==undefined){
    books[idx] = {
      id : id,
      title : title,
      name : author ,
      year : Number(year)
    }

    return res.status(200).json({
      mssg : 'Book details updated successfully',
      book : books[idx]
    })
  }

  res.status(404).json({
    mssg : 'Cant update details due to missing field'
  })
}) 


router.delete('/:id',(req,res)=>{
  const id = Number(req.params.id)

  const idx = books.findIndex((e)=>e.id===id)
  if(idx===-1){
    return res.status(404).json({
      mssg : 'Book does nt exists'
    })
  }

  const data = books.splice(idx,1)
  res.status(200).json({
    mssg : 'Book deleted'
  })
})


module.exports = router