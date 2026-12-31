// Task 4: write your code here
const validateBook=(req,res,next)=>{
    const {title,author,year}=req.body;

    if(!title || !author || year===undefined || typeof year!=="number")
    {
        return res.status(400).json({
            message:"Title,author and year are required. Year must be a number."
        });
    }

    next();
};

module.exports=validateBook;