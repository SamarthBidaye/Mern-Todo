const mongoose=require("mongoose");

const Todo=mongoose.Schema({
    todotask:{
        type:String,
        required:true
    },
    rate:{
        type:Number,
    }
},{timestamps:true});

const todomodel=mongoose.model("Todo",Todo)
module.exports=todomodel;