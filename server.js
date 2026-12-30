const express = require('express')
const bookRouts = require('./routes/bookRoutes')
const logr = require('./middleware/logger')
const app = express()

  app.use(express.json())
  app.use(logr)
    app.use(express.static('public'))

app.get('/', (req, res) => {
    res.send('Welcome to the Book Server')
  })

app.use('/books', bookRouts)

  app.listen(3000, () => {
  console.log("Server started on port 3000")
  })
