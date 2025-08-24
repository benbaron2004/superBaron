const express = require("express");
const router = express.Router();
const orderService = require("../Services/orderService");

router.post("/makeOrder", orderService.makeOrder);

router.get("/getOrdersByEmail", orderService.getOrders);

module.exports = router;
