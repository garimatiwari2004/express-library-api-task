const express = require('express');
const router = express.Router();

function validateBook(req, res, next) {
    const id = req.params.id;
    const { title, author, year } = req.body;

    if (title === undefined || author === undefined || year === undefined || Number.isNaN(year)) {
        res.status(400).json({ message: 'Invalid Input'});
    }
    next();
}

router.use(validateBook);

module.exports = router;