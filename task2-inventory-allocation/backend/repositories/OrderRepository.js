const Order = require("../models/Order");

class OrderRepository {
  async createOrder(productId, quantity, status) {
    return await Order.create({ productId, quantity, status });
  }
}

module.exports = new OrderRepository();
