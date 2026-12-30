// Tasks 1, 3, 4, 5 and 6: write your code here
const express = require('express')
const app = express()
const bookRouter = require('./routes/bookRoutes')

app.use(express.json())

app.get('/',(req,res)=>{
  res.send('Welcome to the Book Server')
})

app.use('/books',bookRouter)

app.listen(3000,()=>{
  console.log("Server is running on port 3000")
})