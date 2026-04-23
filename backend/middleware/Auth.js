const jwt = require("jsonwebtoken");

const authentication = (req,res,next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if(!token){
        return res.json({success:false,message:"token is required"});
    }

    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = { userid: decoded.id };
        next();
    } catch (error) {
        console.log(error);
        return res.json({success:false,message:"error"})
    } 
};

module.exports = {
    authentication
}