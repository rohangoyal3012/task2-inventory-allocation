const orderService = require("../services/OrderService");
const productRepository = require("../repositories/ProductRepository");

class OrderController {
  async createOrder(req, res) {
    try {
      const { productId, quantity } = req.body;
      const result = await orderService.processOrder(productId, quantity);

      if (result.success) {
        res.status(201).json({
          success: true,
          message: result.message,
          data: result.order,
        });
      } else {
        res.status(400).json({
          success: false,
          message: result.message,
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Internal server error: " + error.message,
      });
    }
  }

  async getProducts(req, res) {
    try {
      const products = await productRepository.getAllProducts();
      res.status(200).json({
        success: true,
        data: products,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error fetching products: " + error.message,
      });
    }
  }
}

module.exports = new OrderController();
