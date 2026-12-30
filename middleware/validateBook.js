// Task 4

const validateBook = (req, res, next) =>{
    const {title, author, year} = req.body;

    if(!title || !author || year === undefined || typeof year !== 'number'){
        return res.status(400).json({
            message: 'Title, author and year are required, and year must be a number!'
        });
    }

    next();
};

module.exports = validateBook;
