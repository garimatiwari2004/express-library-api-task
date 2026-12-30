function validateBook(req,res,next){
  const title = req.body.title
    const author = req.body.author
  const year = req.body.year

  if(!title || !author || !year){
    return res.status(400).json({ message: 'title, author and year are required' })
  }

    if(typeof year !== 'number'){
      return res.status(400).json({message: 'year should be a number'})
    }

   next()
}

module.exports = validateBook
