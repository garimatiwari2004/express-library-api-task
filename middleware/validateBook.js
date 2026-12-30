// Task 4: write your code here
const validateBook = (req,res,next)=>{
  const {title,author,year} = req.body 
  if(title=="" || title===undefined){
    return res.status(400).json({
      mssg : 'Title is missing'
    })
  }

  if(author=="" || author===undefined){
    return res.status(400).json({
      mssg : 'Author is missing' 
    })
  }

  if(year===undefined || Number.isNaN(Number(year)) || year===""){
    return res.status(400).json({
      mssg : 'Invalid year'
    })
  }
  next()
}

module.exports = validateBook