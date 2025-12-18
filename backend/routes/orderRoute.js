const express = require("express");
const { createOrder, getUserOrders, getAllOrders, updateOrderStatus } = require("../controller/orderController");

const router = express.Router();

router.post("/", createOrder);
router.get("/user/:userId", getUserOrders);
router.get("/", getAllOrders);
router.put("/:id", updateOrderStatus);

module.exports = router;