const express=require("express");
const app=express();
const cors=require("cors");
const database=require("./Components/database/Mongo");
const router = require("./Components/Routes/todo");


app.use(cors())
app.use(express.json());
app.use('/',router);


database().then(()=>{
    app.listen(process.env.PORT,()=>{
        console.log('Server On Buddy..')
    })
})