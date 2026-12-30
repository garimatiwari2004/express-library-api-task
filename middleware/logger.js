const express = require('express');
const router = express.Router();

const handler = (req, res, next) => {
    console.log(req.method + " " + req.originalUrl);
    next();
}

router.use(handler);

module.exports = router;