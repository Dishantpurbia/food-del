const Food = require(`../models/foodmodel`);
const fs = require(`fs`);

const addfood =  async (req,res)=>{
    try {
        let image_filename = `${req.file.filename}`;
        const newfood = new Food({
            name : req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            image: image_filename
        })
        await newfood.save();    
        res.json({success: true,message:"food added"});
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"error"});
    }
};

const findfood = async (req,res) => {
    try {
        const thefood =  await Food.find({});
        res.json({success: true, data: thefood});
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"error"});
    }
};

const deletefood = async (req, res) => {
  try {
    const deletedfood = await Food.findByIdAndDelete(req.params.id);

    if (!deletedfood) {
      return res.json({ success: false, message: "Food not found" });
    }

    if (deletedfood.image) {
      fs.unlink(`uploads/${deletedfood.image}`, (err) => {
        if (err) console.log("Image delete error:", err);
      });
    }

    res.json({ success: true, message: "Food has been deleted" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "error" });
  }
};

module.exports = {
    addfood,
    findfood,
    deletefood
};
