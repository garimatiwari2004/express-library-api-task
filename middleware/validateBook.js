// Task 4: write your code here
function validate(req,res,next){
    const {title,author,year}=req.body;
    if(!title || !author || !year){
        return res.status(400).json({message:"All fields are required"})
    }
    if(isNaN(year)){
        return res.status(400).json({message:"Year must be a number"});
    }
    next();
}
module.exports=validate;