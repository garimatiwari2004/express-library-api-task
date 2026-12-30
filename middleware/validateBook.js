// Task 4: write your code here
const validateBook = (req, res, next) => {
  const { title, author, year } = req.body;

  if (!title || !author || year === undefined || year === null || year === '') {
    return res.status(400).json({
      message: 'Please provide title, author, and year.'
    });
  }

  if (typeof year !== 'number' || Number.isNaN(year)) {
    return res.status(400).json({
      message: 'Year must be a valid number.'
    });
  }

  next();
};

module.exports = validateBook;
