const User = require(`../models/usermodel`);
const validator = require(`validator`);
const jwt = require("jsonwebtoken");
const bcrypt = require(`bcrypt`);

const register = async(req,res)=>{
    
    const {name,email,password} = req.body;
    const exitname = await User.findOne({name});
    if(exitname){
       return res.json({message:"name already exits"});
    };

    if(!validator.isEmail(email)){
       return res.json({message:"please enter valid email"});
    };

    if(password.length<8){
       return  res.json({message:"password already exit"})
    };

    //hashing 
    const hashpassword = await bcrypt.hash(password,10);

    try {
        const newuser = new User({
            name:name,
            email:email,
            password:hashpassword
        })

        const token = jwt.sign(
            {id:newuser._id},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        );
    
        await newuser.save();
        return res.json({success:true,token,message:"User is created"});
    } catch (error) {
        console.log(error);
        return res.json({success:false,message:"there is somehting wrong in creating new user"});
    }
};

const login =  async(req,res)=>{
    const {email,password}= req.body;
    try {
        const user = await User.findOne({email});
        if(!user){
            return res.json({success:false,message:"email dosnt exit"});
        }
        const ismatch =  await bcrypt.compare(password,user.password);
        if(!ismatch){
            return res.json({success:false,message:"wrong password"});
        }
        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:'1d'}
        );
        
        return res.json({
            success:true,
            message:"successfully login",
            token,
            user:{
            email:user.email,
            name:user.name,
        }})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"something went wrong"});
    }
};

module.exports = {
    register,
    login
};