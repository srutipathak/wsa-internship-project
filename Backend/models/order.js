//order:
//delivery address
//which restaurant
//which user
//which items ordered
//payment details
//total price 
//order status (pending, preparing, delivered, cancelled)

//part1:delivery info
//part2:info=>who and from where
//part3:items ordered
//part4:payment details
//part5:total price
//part6:order status
//part7:time tracking

const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
        deliveryInfo: {
            address: { type: String },
            city: { type: String },
            postalCode: { type: String },
            phoneNo: { type: String },
            country: { type: String }
        },
        restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        ordersItems: [{
            name: { type: String, required: true },
            quantity: { type: Number, required: true },
            image: { type: String, default: "" },
            price: { type: Number, required: true },
            foodItem: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodItem', required: true },
        }],
        paymentInfo: {
            id: { type: String },
            status: { type: String },
        },
        paidAt: { type: Date },
        itemsPrice: { type: Number, default: 0.0 },
        taxPrice: { type: Number, default: 0.0 },
        deliveryCharge: { type: Number, default: 0.0 },
        finalTotal: { type: Number, required: true, default: 0.0 },
        orderStatus: { type: String, required: true, default: 'Processing' },
        deliveredAt: { type: Date },
        createdAt: { type: Date, default: Date.now }
})

//stock management
//before saving orders:
//1. check each food item
//2. verify stock
//3.rduce stock
//4. save order
//Pre-save middleware

//user places order
//backend receives order details
//before saving => check stock
//reduce stock
//save order
//return response

// orderSchema.pre('save', async function (next) {
//   try {
//     for (const item of this.orderItems) {
//       const foodItem = await mongoose
//         .model('FoodItem')
//         .findById(item.foodItem);

//       if (!foodItem) {
//         throw new Error(`Food item not found`);
//       }

//       if (foodItem.stock < item.quantity) {
//         throw new Error(`Insufficient stock for ${item.name}`);
//       }

//       foodItem.stock -= item.quantity;
//       await foodItem.save();
//     }

//     next();
//   } catch (error) {
//     next(error);
//   }
// });

module.exports = mongoose.model('Order', orderSchema);