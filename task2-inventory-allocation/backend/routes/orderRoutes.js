const express = require("express");
const orderController = require("../controllers/OrderController");

const router = express.Router();

router.post("/order", (req, res) => orderController.createOrder(req, res));
router.get("/products", (req, res) => orderController.getProducts(req, res));

module.exports = router;
