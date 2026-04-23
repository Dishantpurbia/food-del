const express = require(`express`);
const router = express.Router();
const {authentication} = require(`../middleware/Auth`); 
const {getcart,showcart,removecart} = require(`../controller/cart_controller`);

router.post(`/add`,authentication,getcart);
router.post(`/remove`,authentication,removecart);
router.post(`/get`,authentication,showcart);

module.exports = router;