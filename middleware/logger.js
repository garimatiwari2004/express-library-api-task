// Task 4: write your code here

const logger = (req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);

    next();
};

module.exports = logger;
