// Task 4: write your code here

function validateBook(req,res,next)
{
    const {title,author,year}= req.body;
    
    if(!title || !author || year===undefined)
    {
        return res.status(400).json({message:"Missing required fields"});
    }
    else if( typeof year!=="number")
    {
        return res.status(400).json({message:"Year must be a number"});
    }
    else
    {
        return next();
    }
}

export default validateBook;