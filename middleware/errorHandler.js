// Task 6: write your code here
function errorHandling(err,req,res,next){
    console.log(err.message);
    res.status(500).json({message:"Internal server error"});
}
module.exports=errorHandling;