//show all menus
//create  menu
//delete menu
//add item to menu

const Menu = require('../models/menu');

const ErrorHandler = require('../utils/errorHandler');
const catchAsyncErrors = require('../middlewares/catchAsyncErrors');

//get all menus
exports.getAllMenus = catchAsyncErrors(async (req, res, next) => {
    //filter logic
    //2 cases: 1. restaurant exist => get menu of that restaurant
    //         2. restaurant doesn't exist => get all menus
    const filter = req.params.storeId ? { restaurant: req.params.storeId } : {};

    //fetch data from database
    const menu = await Menu.find(filter).populate("menu.items")

    res.status(200).json({
        status: "success",
        count: menu.length,
        data: menu
    })
});

//create menu
exports.createMenu = catchAsyncErrors(async (req, res, next) => {
    const { restaurant, menu } = req.body;
    const category = menu?.[0]?.category;

    if (!restaurant || !category) {
        return next(new ErrorHandler("Please provide restaurant and category", 400));
    }

    // ✅ Check if a Menu document already exists for this restaurant
    let existingMenu = await Menu.findOne({ restaurant });

    if (existingMenu) {
        // ✅ Add new category to existing Menu document
        const categoryExists = existingMenu.menu.find(c => c.category === category);
        if (categoryExists) {
            return next(new ErrorHandler("Category already exists", 400));
        }
        existingMenu.menu.push({ category, items: [] });
        await existingMenu.save();
        return res.status(200).json({
            status: "success",
            data: existingMenu
        });
    }

    // ✅ Create new Menu document only if none exists
    const newMenu = await Menu.create({
        restaurant,
        menu: [{ category, items: [] }]
    });

    res.status(201).json({
        status: "success",
        data: newMenu
    });
});

//delete menu
exports.deleteMenu = catchAsyncErrors(async (req, res, next) => {
    const menuDoc = await Menu.findOne({ restaurant: req.params.storeId });

    if (!menuDoc) {
        return next(new ErrorHandler("Menu not found", 404));
    }

    // ✅ Remove the specific category by its _id
    const categoryIndex = menuDoc.menu.findIndex(
        (c) => c._id.toString() === req.params.menuId
    );

    if (categoryIndex === -1) {
        return next(new ErrorHandler("Category not found", 404));
    }

    menuDoc.menu.splice(categoryIndex, 1);
    await menuDoc.save();

    res.status(200).json({ status: "success" });
});

//add items to menu
exports.addItemsToMenu = catchAsyncErrors(async (req, res, next) => {
    const {category, foodItemId} = req.body;
    const menuId = req.params.menuId;

    if (!menuId) {
        return next(new ErrorHandler("Please provide menuId", 400));
    }
    const menu = await Menu.findById(menuId);
    if (!menu) {
        return next(new ErrorHandler("Menu not found with that ID", 404));
    }

    //find category
    let cat = menu.menu.find((c) => c.category === category);

    //if cat not found then create new one
    if(!cat) {
        cat = {category, items: []};
        menu.menu.push(cat);
    }

    //add items to category
    cat.items.push(foodItemId);
    await menu.save();
    await menu.populate("menu.items")

    res.status(200).json({
        status: "success",
        data: menu
    })
})