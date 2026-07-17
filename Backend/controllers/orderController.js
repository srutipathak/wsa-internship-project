const Order = require("../models/order");
const Cart = require("../models/cartModel");
const { ObjectId } = require("mongodb");
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

//get single order => api/v1/order/:id
//1. get order by id from url
//2. find order in database using id
//3. if order not found, return error response
//4. if order found, return order details response

//populate => join data from another collection
exports.getSingleOrder = catchAsyncErrors(async (req, res, next) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name email")
    .populate("restaurant")
    .exec();

  if (!order) {
    return next(new ErrorHandler("Order not found with this id", 404));
  }

  res.status(200).json({
    success: true,
    order,
  });
});

//get logged in user orders => api/v1/orders/me

//get loggedin user id
//find orders of that user
//return all orders

//backend = filtering data based on user

exports.myOrders = catchAsyncErrors(async (req, res, next) => {
  const orders = await Order.find({ user: req.user._id })
    .populate("user", "name email")
    .populate("restaurant")
    .exec();

  console.log("USER:", req.user);
  console.log("ORDERS FOUND:", orders);

  res.status(200).json({
    success: true,
    orders,
  });
});

//get all orders => api/v1/admin/orders

//get all orders from database
//calculate total revenue
//return orders and total revenue

//backend => data + calculation

exports.allOrders = catchAsyncErrors(async (req, res, next) => {
  const orders = await Order.find();
  let totalAmount = 0;
  orders.forEach((order) => {
    totalAmount += order.finalTotal;
  });

  res.status(200).json({
    success: true,
    totalAmount,
    orders,
  });
});

exports.createOrder = catchAsyncErrors(async (req, res, next) => {
  const { orderItems, restaurant } = req.body;

  const userId = req.user._id;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: "No items in order" });
  }

  const finalTotal = orderItems.reduce(
    (acc, item) => acc + item.foodItem.price * item.quantity,
    0,
  );

  const order = await Order.create({
    user: userId,
    restaurant,
    ordersItems: orderItems,
    finalTotal,
    orderStatus: "Processing",
  });

  console.log("ORDER SAVED:", order);

  res.status(201).json({
    success: true,
    order,
  });
});

exports.createOrderFromSession = catchAsyncErrors(async (req, res, next) => {
  const { session_id } = req.body;

  console.log("SESSION ID:", session_id);
  console.log("USER ID:", req.user?._id);

  let session;

  try {
    console.log("Calling Stripe...");

    session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["line_items"],
    });

    console.log("Stripe responded:", session.payment_status);

    console.log("SHIPPING:", JSON.stringify(session.shipping_details));
    console.log("CUSTOMER:", JSON.stringify(session.customer_details));
    
  } catch (stripeErr) {
    console.error("STRIPE ERROR:", stripeErr.message);
    return next(new ErrorHandler("Stripe error: " + stripeErr.message, 500));
  }

  if (session.payment_status !== "paid") {
    return next(new ErrorHandler("Payment not completed", 400));
  }

  const cart = await Cart.findOne({ user: req.user._id })
    .populate({ path: "items.foodItem", select: "name price images stock" })
    .populate("restaurant");

  console.log("CART:", cart?._id, "ITEMS:", cart?.items?.length);

  if (!cart || cart.items.length === 0) {
    return next(new ErrorHandler("Cart is empty", 400));
  }

  const shipping = session.shipping_details || session.customer_details;

  try {
    const order = await Order.create({
      user: req.user._id,
      restaurant: cart.restaurant._id,
      ordersItems: cart.items.map((item) => ({
        name: item.foodItem.name,
        quantity: item.quantity,
        image: Array.isArray(item.foodItem.images) && item.foodItem.images.length > 0
        ? item.foodItem.images[0].url
        : "",
        price: item.foodItem.price,
        foodItem: item.foodItem._id,
      })),
      deliveryInfo: {
        address: shipping?.address?.line1 || "Not provided",
        city: shipping?.address?.city || "Not provided",
        postalCode: shipping?.address?.postal_code || "Not provided",
        phoneNo: session.customer_details?.phone || "Not provided",
        country: shipping?.address?.country || "Not provided",
      },
      paymentInfo: {
        id: session.payment_intent,
        status: session.payment_status,
      },
      paidAt: new Date(),
      itemsPrice: cart.items.reduce(
        (acc, item) => acc + item.foodItem.price * item.quantity,
        0,
      ),
      finalTotal: session.amount_total / 100,
    });

    console.log("ORDER SAVED:", order._id); // ✅ confirm save

    await Cart.deleteOne({ _id: cart._id });
    console.log("CART CLEARED"); // ✅ confirm cart cleared

    res.status(201).json({ success: true, order });
  } catch (err) {
    console.error("ORDER CREATE ERROR:", err.message); // ✅ see exact error
    return next(new ErrorHandler(err.message, 500));
  }
});

module.exports = {
  getSingleOrder: exports.getSingleOrder,
  myOrders: exports.myOrders,
  allOrders: exports.allOrders,
  createOrder: exports.createOrder,
  createOrderFromSession: exports.createOrderFromSession,
};
