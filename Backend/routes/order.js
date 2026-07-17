const express = require('express');
const router = express.Router();
const Order = require('../models/order');

const { getSingleOrder, myOrders, allOrders, createOrder, createOrderFromSession } = require('../controllers/orderController');
const authController = require('../controllers/authController');

router.route("/me/myOrders").get(authController.protect, myOrders);
router.route("/new").post(authController.protect, createOrder);
router.route("/create-from-session").post(authController.protect, createOrderFromSession);
router.route("/:id").get(authController.protect, getSingleOrder);

router.get("/debug/all", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

module.exports = router;