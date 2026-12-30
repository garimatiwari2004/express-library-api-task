// Task 4: write your code here
function validateBook(req,res,next){
    const {title,author,year} = req.body ?? {}

    if(!title || !author || !Number.isFinite(year)){
        return res.status(400).json({"message":"Invalid Input"})
    }
    next()

}

module.exports = validateBook