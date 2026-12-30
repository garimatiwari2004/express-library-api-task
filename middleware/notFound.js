// Task 6: write your code here
 const notFound = (req,res,next)=>{
  return res.status(404).json({
    mssg : 'Route not found'
  })
}


module.exports = notFound