const Product = require("../models/Product");

class ProductRepository {
  async getProductById(productId) {
    return await Product.findById(productId);
  }

  async updateStockAtomic(productId, quantity) {
    return await Product.findOneAndUpdate(
      { _id: productId, stock: { $gte: quantity } },
      { $inc: { stock: -quantity } },
      { new: true }
    );
  }

  async getAllProducts() {
    return await Product.find();
  }
}

module.exports = new ProductRepository();
