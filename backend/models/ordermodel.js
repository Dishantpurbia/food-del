const mongoose = require("mongoose");

const orderschema = new mongoose.Schema({
    userid:{type:String,required:true},
    items:{type:Array,required:true},
    amount:{type:Number,required:true},
    address:{type:Object,required:true},
    status:{type:String,default:"Food Processing"},
    date:{type:Date,default:Date.now()},
    payment:{type:Boolean,default:false},
    razorpay_order_id:{type:String,required:true}
});

module.exports = mongoose.models.order || mongoose.model("Order",orderschema);