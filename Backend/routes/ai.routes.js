const express = require("express");
const router = express.Router();
const aiController = require("../controllers/ai.controller");

// router.post("/generate-food-ai", aiController.generateFoodAI);
router.get("/test", (req,res) => {
    res.send("AI route working");
})

// router.post(
//     "/generate-food-ai/:foodId",
//     aiController.generateAndSaveFoodAI
// );

router.post("/generate-food-ai", aiController.generateFoodAI);

router.post("/generate-food-ai/:foodId", (req,res,next) => {
    console.log("FOOD ID:", req.params.foodId);
    next();
}, aiController.generateAndSaveFoodAI);

module.exports = router;
