const express = require(`express`);
const router = express.Router();
const {authentication} = require(`../middleware/Auth`)
const {placeorder , verify , myorder, allorders , status} = require(`../controller/order_controller`);

router.post(`/placeorder`,authentication,placeorder);
router.post(`/verify`,authentication,verify);
router.post(`/myorders`,authentication,myorder);
router.get(`/allorders`,allorders);
router.post(`/status`,status);


module.exports = router;
