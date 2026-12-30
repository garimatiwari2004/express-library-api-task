// Task 4: write your code here

function validateBook (req, res, next) {
    const {title, author, year} = req.body || {};

    if(!title || !author || year === undefined) {
        return res.status(400).json({message:"title, author and year are required"})
    }

    if(typeof year !== "number") {
        return res.status(400).json({message:"year must be a number"});
    }

    next();
}

module.exports = validateBook;