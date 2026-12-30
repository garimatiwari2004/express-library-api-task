// Tasks 1, 3, 4, 5 and 6: write your code here
import express from "express";
import bookRoutes from "./routes/bookRoutes.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler.js";
import notFound from "./middleware/notFound.js";

const app= express();

app.use(express.json());
app.use(logger)
app.use(express.static("public"));


app.get("/",(req,res)=>
{
    res.send("Welcome to the Book Server!!!");
})

app.get("/crash",(req,res)=>{
    throw new Error("Server crashed intentionally");
})

//book routes mounting
app.use("/books", bookRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(3000, ()=>
{
    console.log("Server listening on Port 3000")
})