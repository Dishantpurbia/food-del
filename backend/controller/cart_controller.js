const { json } = require("body-parser");
const usermodel = require(`../models/usermodel`);

const getcart = async (req, res) => {
    try {
        const itemid = req.body.itemid;
        const user = await usermodel.findById(req.user.userid);
        const cartitem = user.cartdata || {};
        if (!cartitem[itemid]) {
            cartitem[itemid] = 1;
        }
        else {
            cartitem[itemid] += 1;
        }
        await usermodel.findByIdAndUpdate(req.user.userid, { cartdata: cartitem });
        return res.json({ success: true, message: "item added" });
    } catch (error) {
        console.log(error);
        return res.json({ success: false, error })
    }
};

const showcart = async(req,res) => {
    try {
        const user = await usermodel.findById(req.user.userid);
        const cartitem = user.cartdata || {};
        return res.json({success:true,data:cartitem});
    } catch (error) {
        console.log(error);
        return res.json({success:false,message:"error"});
    }
}

const removecart = async (req, res) => {
    try {
        const itemid = req.body.itemid;
        const user = await usermodel.findById(req.user.userid);
        const cartitem = user.cartdata || {};
        if (cartitem[itemid]) {
            cartitem[itemid] -= 1;
        }
        await usermodel.findByIdAndUpdate(req.user.userid, { cartdata: cartitem });
        return res.json({ success: true, message: "item removed" });
    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: "error" });
    }
}

module.exports = {
    getcart,
    showcart,
    removecart
}