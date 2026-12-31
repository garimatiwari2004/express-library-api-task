// Tasks 1, 3, 4, 5 and 6
const express=require("express");
const app=express();
const bookRoute=require("./routes/bookRoutes");
const logger=require("./middleware/logger");
app.use(express.json());
app.use(logger);
app.use(express.static("public"));
app.use('/books',bookRoute);
app.get('/',(req,res)=>{
    res.send('Welcome to the Book Server');
});

app.listen(3000,()=>{
    console.log(`Server running at http://localhost:3000`);
});