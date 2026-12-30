// Task 4: write your code here
function logger(req,res,next){
    console.log(req.method,req.url);
    next();
}
module.exports=logger;