const mongoose = require("mongoose");

const userschema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    cartdata:{type:Object,default:{}}
},{minimize:false});

module.exports =  mongoose.models.User ||mongoose.model("User",userschema);