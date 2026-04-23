const express = require(`express`);
const router = express.Router();
const multer = require("multer");

const {addfood,findfood,deletefood} = require(`../controller/food_controller`);

const storage = multer.diskStorage({
    destination:"uploads",
    filename: (req,file,cb)=>{
         cb(null,`${Date.now()}${file.originalname}`);
    }
})

const uploads = multer({storage:storage});

router.post(`/add`,uploads.single("image"), addfood);
router.get(`/find`,findfood);
router.delete(`/delete/:id`,deletefood);

module.exports = router;