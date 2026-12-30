// Task 6: write your code here

function errorHandler(err,req,res,next)
{
    if(err.status)
    {
        return res.status(err.status).json({message:err.message});

    }
    else
    {
        return res.status(500).json({message:"Internal Server Error"});
    }
}

export default errorHandler;   