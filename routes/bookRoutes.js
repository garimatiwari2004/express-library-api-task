const express = require('express')
const router = express.Router()
const books = require('../data/books')
const validateBook = require('../middleware/validateBook')

router.get('/', (req, res) => {
  const authr = req.query.author
    if (authr) {
      let filltered = books.filter((b) => {
        return b.author.toLowerCase().includes(authr.toLowerCase())
      })
      return res.json(filltered)
    }
  res.json(books)
})

router.get('/:id', (req,res)=>{
    const id_num = parseInt(req.params.id)
  const bookfound = books.find((b) => b.id === id_num)

  if(!bookfound){
      return res.status(404).json({ message: 'Book not found' })
  }
    res.json(bookfound)
})

router.post('/', validateBook, (req, res)=>{
  const title = req.body.title
  const author = req.body.author
    const year = req.body.year

  let maxid = 0
  for(let i=0; i < books.length; i++){
    if(books[i].id > maxid){
      maxid = books[i].id
    }
  }

  const newbok = {
    id: maxid + 1,
    title: title,
    author: author,
    year: year
  }
    books.push(newbok)
  res.status(201).json(newbok)
})

router.put('/:id', validateBook, (req,res)=>{
    const id_num = parseInt(req.params.id)
  const bookfound = books.find((b)=> b.id === id_num)
  if(!bookfound){
    return res.status(404).json({message: 'Book not found'})
  }

    bookfound.title = req.body.title
  bookfound.author = req.body.author
  bookfound.year = req.body.year

  res.json(bookfound)
})


router.delete('/:id',(req, res) => {
  const id_num = parseInt(req.params.id)
    const indx = books.findIndex((b)=> b.id == id_num)
  if(indx === -1){
      return res.status(404).json({ message: 'Book not found' })
  }

  books.splice(indx, 1)
    res.json({message: "Book deleted"})
})

module.exports = router
