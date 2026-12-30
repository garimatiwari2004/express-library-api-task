// Tasks 1, 3, 4, 5 and 6: write your code here
const express=require('express');
const app=express();
app.use(express.json());
const bookRoutes =require('./routes/bookRoutes');
const logger =require('./middleware/logger');
app.use(logger);
app.use(express.static('public'));
app.get('/',(req,res)=>{
    res.send("Welcome to the Book Server");
})
app.use('/books',bookRoutes);
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});