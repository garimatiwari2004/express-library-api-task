const validateBook = (req, res, next) => {
  const { title, author, year } = req.body;

  if (title === undefined || author === undefined || year === undefined) {
    return res.status(400).json({ message: 'title, author, and year are required' });
  }

  if (typeof year !== 'number' || Number.isNaN(year)) {
    return res.status(400).json({ message: 'year must be a number' });
  }

  next();
};

module.exports = validateBook;
