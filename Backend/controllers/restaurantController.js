const Restaurant = require("../models/restaurant");
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const APIFeatures = require("../utils/apiFeatures");
const cloudinary = require("../config/cloudinary"); 

// Fetch restaurants with searching and sorting
exports.getAllRestaurants = catchAsyncErrors(async (req, res, next) => {
    const apiFeatures = new APIFeatures(Restaurant.find(), req.query)
    .search()
    .sort();

    const restaurants = await apiFeatures.query;
    res.status(200).json({
        status: "success",
        count: restaurants.length,
        restaurants: restaurants,
    });
});


//Creating new restaurant
exports.createRestaurant = catchAsyncErrors(async (req, res, next) => {
    const body = { ...req.body };  // ✅ copy req.body

    if (body.imageUrl) {
        try {
            const result = await cloudinary.uploader.upload(body.imageUrl, {
                folder: "restaurants",
                width: 800,
                crop: "scale",
            });
            body.images = [{
                public_id: result.public_id,
                url: result.secure_url,
            }];
        } catch (err) {
            body.images = [{
                public_id: "default",
                url: body.imageUrl,
            }];
        }
        delete body.imageUrl;
    }

    const restaurant = await Restaurant.create(body);  // ✅ use body not req.body

    res.status(201).json({
        status: "success",
        data: restaurant,
    });
});

//Fetching new restaurant by ID
exports.getRestaurant = catchAsyncErrors(async (req, res, next) => {
    const restaurant = await Restaurant.findById(req.params.storeId);
    
    if (!restaurant) {
        return next(new ErrorHandler("Restaurant not found with that ID", 404));
    }
    res.status(200).json({
        status: "success",
        data: restaurant,
    });
});

//Delete restaurant
exports.deleteRestaurant = catchAsyncErrors(async (req, res, next) => {
    const restaurant = await Restaurant.findByIdAndDelete(req.params.storeId);

    if (!restaurant) {
        return next(new ErrorHandler("Restaurant not found with that ID", 404));
    }
    //204 - deleted successfully
    res.status(204).json({
        status: "success"
    });
});

