const validateBook = (req, res, next) => {
    const { title, author, year } = req.body || {}
    if (!title || !author) {
        return res.status(400).json({
            message: 'Title and author are required'
        })
    }
    if (year === undefined || typeof year !== 'number') {
        return res.status(400).json({
            message: 'Year is required and must be a number'
        })
    }
    next()
}

module.exports = validateBook
