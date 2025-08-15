const mongoose=require("mongoose");
require("dotenv").config();

const database=async()=>{
    try {
        const connect=await mongoose.connect(process.env.MONGO_URI);
        if(connect){
            console.log('DataBase Connected')
        }
    } catch (error) {
        console.error("DataBase Connection Error",error.message)
    }
}
module.exports=database