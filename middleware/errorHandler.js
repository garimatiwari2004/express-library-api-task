// Task 6: write your code here
const errorHandler = (err,req,res,next)=>{
  const status = err.status || 500 

  return res.status(status).json({
    message : err.message
  })
}

module.exports = errorHandler