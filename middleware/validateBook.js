function validateBook(req, res, next) {
  const { title, author, year } = req.body || {};

  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ message: 'Title is required and must be a non-empty string' });
  }
  if (typeof author !== 'string' || author.trim() === '') {
    return res.status(400).json({ message: 'Author is required and must be a non-empty string' });
  }
  if (typeof year !== 'number' || !Number.isFinite(year)) {
    return res.status(400).json({ message: 'Year is required and must be a number' });
  }

  return next();
}

module.exports = validateBook;
