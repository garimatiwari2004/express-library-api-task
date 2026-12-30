// Task 4: write your code here

function logger(req,res,next)
{
    console.log(`${req.method} ${req.originalUrl}`);
    return next();
}

export default logger;
