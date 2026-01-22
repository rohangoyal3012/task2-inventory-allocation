const productRepository = require("../repositories/ProductRepository");
const orderRepository = require("../repositories/OrderRepository");
const { mongoose } = require("../database/connection");

class OrderService {
  async processOrder(productId, quantity) {
    if (!productId || !quantity) {
      return {
        success: false,
        message: "Product ID and quantity are required",
      };
    }

    if (quantity <= 0 || !Number.isInteger(quantity)) {
      return { success: false, message: "Quantity must be a positive integer" };
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return { success: false, message: "Invalid product ID format" };
    }

    try {
      const product = await productRepository.getProductById(productId);

      if (!product) {
        return { success: false, message: "Product not found" };
      }

      if (product.stock < quantity) {
        return {
          success: false,
          message: `Insufficient stock. Available: ${product.stock}, Requested: ${quantity}`,
        };
      }

      const updatedProduct = await productRepository.updateStockAtomic(
        productId,
        quantity
      );

      if (!updatedProduct) {
        return { success: false, message: "Failed to update stock" };
      }

      const order = await orderRepository.createOrder(
        productId,
        quantity,
        "success"
      );

      return {
        success: true,
        message: "Order placed successfully",
        order: {
          id: order._id,
          productId: order.productId,
          quantity: order.quantity,
          status: order.status,
          remainingStock: updatedProduct.stock,
        },
      };
    } catch (error) {
      return { success: false, message: "Error: " + error.message };
    }
  }
}

module.exports = new OrderService();
