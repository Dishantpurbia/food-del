const mongoose = require(`mongoose`);

const foodschema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required :true 
    },

    image: {
        type: String,
        required: true
    },

    category:{
        type: String,
        required: true
    }
 },
{
    timestamps:true
}
);

module.exports = mongoose.models.Food || mongoose.model("Food",foodschema);