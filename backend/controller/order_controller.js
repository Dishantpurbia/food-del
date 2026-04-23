const Order = require(`../models/ordermodel`);
const User = require(`../models/usermodel`);
const razorpay = require(`../config/razorpay`);
const crypto = require("crypto");
const { truncate } = require("fs");

const placeorder = async (req, res) => {
  try {

    const { items } = req.body;

    const amount = items.reduce((acc, item) => {
      return acc + item.price * item.quantity;
    }, 0);

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: 'order' + Date.now()
    })

    const neworder = new Order({
      userid: req.user.userid,
      items: req.body.items,
      address: req.body.address,
      date: req.body.date,
      status: req.body.status,
      payment: req.body.payment,
      amount: req.body.amount,
      razorpay_order_id: order.id
    })

    await neworder.save();

    return res.json({ success: true, order });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: "error" });
  }
};

const verify = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedsignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedsignature === razorpay_signature) {
      const order = await Order.findOneAndUpdate({ razorpay_order_id }, {
        payment: true,
        status: "paid"
      },
        { new: true }
      );

      await User.findByIdAndUpdate(order.userid, { cartdata: {} });
      return res.json({ success: true, message: "order verify" });
    } else {
      return res.json({ success: false, message: "cant verify" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false });
  }
};

const myorder = async (req, res) => {
  try {
    const order = await Order.find({ userid: req.user.userid });
    return res.json({ success: true, data: order });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: "error" });
  }
};

const allorders = async (req, res) => {
  try {
    const orders = await Order.find({});
    return res.json({success:true,data: orders});
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: "error" });
  }
}

const status = async(req,res) => {
  try {
    const { orderid, status } = req.body;
    await Order.findByIdAndUpdate(orderid, { status });
    return res.json({success:true,message:"status updated"});
  } catch (error) {
     return res.json({success:false,message:"status updated"});
  }
}

module.exports = {
  placeorder,
  verify,
  myorder,
  allorders,
  status
}