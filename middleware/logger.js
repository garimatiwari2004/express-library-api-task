// Task 4: write your code here
function logger(req,res,next){
    console.log(`Method:${req.method} , URL:${req.originalUrl}`)
    next()
}

module.exports = logger