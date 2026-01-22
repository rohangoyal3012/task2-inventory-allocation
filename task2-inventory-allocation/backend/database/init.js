const { connectDB, mongoose } = require("./connection");
const Product = require("../models/Product");

async function initDatabase() {
  try {
    await connectDB();
    const count = await Product.countDocuments();

    if (count === 0) {
      const products = [
        { name: "Laptop", stock: 10 },
        { name: "Mouse", stock: 50 },
        { name: "Keyboard", stock: 30 },
        { name: "Monitor", stock: 15 },
        { name: "Headphones", stock: 5 },
      ];

      await Product.insertMany(products);
      console.log("Products seeded successfully");

      const seededProducts = await Product.find();
      seededProducts.forEach((p) =>
        console.log(`- ${p.name} (ID: ${p._id}, Stock: ${p.stock})`)
      );
    } else {
      console.log("Products already exist");
    }

    console.log("Database ready");
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

initDatabase();
