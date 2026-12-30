// Task 4: write your code here
const logger = (req,res,next)=>{
  const method = req.method 
  const url = req.originalUrl
  console.log(`${method} ${url}`)
  next()
}

module.exports = logger