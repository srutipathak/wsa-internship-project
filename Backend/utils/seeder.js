const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Fooditem = require('../models/foodItem');
const Menu = require('../models/menu');
const Restaurant = require('../models/restaurant');
const connectDatabase = require('../db'); 

dotenv.config({ path: 'config/config.env' });
connectDatabase();


const seedData = async () => {
  try {
    await Fooditem.deleteMany();
    await Menu.deleteMany();
    await Restaurant.deleteMany();
    
    console.log('✅ Database cleared');

    // Helper to fix the $oid issue
    const fixIds = (data) => data.map(item => ({
      ...item,
      _id: item._id.$oid || item._id // Extract the string from $oid if it exists
    }));

    const fooditems = fixIds(require('../../Database/Internship.fooditems.json'));
    const menusData = fixIds(require('../../Database/Internship.menus.json'));
    const restaurantsData = fixIds(require('../../Database/Internship.restaurants.json'));
    
    await Fooditem.insertMany(fooditems);
    await Menu.insertMany(menusData);
    await Restaurant.insertMany(restaurantsData);
    
  } catch (error) {
    process.exit(1);
  }
};