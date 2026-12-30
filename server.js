const port = 3000;
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to the Book Server');
});

app.listen(port, () => {
    console.log('Server is runnning');
});