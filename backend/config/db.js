const mongoose = require(`mongoose`);

const connectdb = async ()=>{
    try {
        const url = process.env.MONGO_ATLAS_URL;
         await mongoose.connect(url);
         console.log("database connect");
    } catch (error) {
        console.log("database connection failed");
        process.exit(1);
    }
}

module.exports = connectdb;