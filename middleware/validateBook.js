const validateBook = (req, res, next) => {
    const {title, author, year} = req.body;
    if (!title || !author || !year) {
        return res.status(400).json({ message: 'Title, author, and year are required' });
    }
    next();
};

module.exports = validateBook;
