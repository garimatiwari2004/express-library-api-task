function validateBook(req, res, next) {
  const { title, author, year } = req.body || {};

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'A title is required' });
  }

  if (typeof author !== 'string' || !author.trim()) {
    return res.status(400).json({ message: 'An author is required' });
  }

  if (typeof year !== 'number' || !Number.isFinite(year)) {
    return res.status(400).json({ message: 'Year must be a number' });
  }

  next();
}

module.exports = validateBook;
