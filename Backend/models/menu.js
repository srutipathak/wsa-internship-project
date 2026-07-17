//we need
// Categories
//inside each category we need items
//each item reference of products
//whole menu => belong to that restaurant

const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    menu: [{
        category: {type: String},
            items: [{
                type: mongoose.Schema.Types.ObjectId,
                ref: 'FoodItem'
            }]
    }],
    restaurant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant'
    },
},
{
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
})

const Menu = mongoose.model('Menu', menuSchema);

module.exports = Menu;