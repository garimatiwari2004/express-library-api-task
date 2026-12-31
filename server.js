// Tasks 1, 3, 4, 5 and 6: write your code here
const express = require('express')
const path = require('path')
const bookRoute = require('./routes/bookRoutes')
const logger = require('./middleware/logger')
const notFound = require('./middleware/notFound')
const errorHandler = require('./middleware/errorHandler')
const app = express()

app.use(logger)
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))
app.use('/books',bookRoute)
app.get('/',(req,res)=>{
    return res.send('Welcome to the Book Server')
})
app.get('/crash',(req,res)=>{
    throw new Error('Something went wrong')
})
app.use(notFound)
app.use(errorHandler)
app.listen(3000,(req,res)=>{
    console.log('Server is running on port 3000')
})
module.exports = app
