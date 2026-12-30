// Task 6: write your code here

function notFound(req,res,next)
{
    return res.status(404).json({message:"Route not found"});
}

export default notFound;