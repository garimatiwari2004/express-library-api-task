const express = require('express')
const router = express.Router()
const books = require('../data/books')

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

module.exports = router
