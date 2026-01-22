const axios = require("axios");

const API_URL = "http://localhost:3000/api/order";
const PRODUCT_ID = "6971bf970bf72e6dd8bdcd63";

console.log("=== Testing Inventory Allocation API ===\n");

async function testAPI() {
  try {
    console.log("Test 1: Placing order for Laptop, Quantity 2");
    const response1 = await axios.post(API_URL, {
      productId: PRODUCT_ID,
      quantity: 2,
    });
    console.log("✓ Success:", JSON.stringify(response1.data, null, 2));
    console.log("\n---\n");

    // Test 2: Another Successful Order
    console.log("Test 2: Placing order for Product 2 (Mouse), Quantity 5");
    const response2 = await axios.post(API_URL, {
      productId: 2,
      quantity: 5,
    });
    console.log("Response:", JSON.stringify(response2.data, null, 2));
    console.log("\n---\n");

    // Test 3: Insufficient Stock
    console.log(
      "Test 3: Placing order for Product 5 (Headphones), Quantity 10 (Stock only 5)"
    );
    try {
      const response3 = await axios.post(API_URL, {
        productId: 5,
        quantity: 10,
      });
      console.log("Response:", JSON.stringify(response3.data, null, 2));
    } catch (error) {
      console.log("Response:", JSON.stringify(error.response.data, null, 2));
    }
    console.log("\n---\n");

    // Test 4: Product Not Found
    console.log("Test 4: Placing order for Product 999 (doesn't exist)");
    try {
      const response4 = await axios.post(API_URL, {
        productId: 999,
        quantity: 1,
      });
      console.log("Response:", JSON.stringify(response4.data, null, 2));
    } catch (error) {
      console.log("Response:", JSON.stringify(error.response.data, null, 2));
    }
    console.log("\n---\n");

    // Test 5: Concurrency Test - Order more than remaining stock
    console.log(
      "Test 5: Testing concurrency - Product 5 (Headphones) should have 5 left"
    );
    console.log("Placing TWO simultaneous orders of quantity 3 each...");

    const order1Promise = axios.post(API_URL, { productId: 5, quantity: 3 });
    const order2Promise = axios.post(API_URL, { productId: 5, quantity: 3 });

    const results = await Promise.allSettled([order1Promise, order2Promise]);

    console.log(
      "Order 1:",
      results[0].status === "fulfilled"
        ? JSON.stringify(results[0].value.data, null, 2)
        : JSON.stringify(results[0].reason.response.data, null, 2)
    );

    console.log(
      "\nOrder 2:",
      results[1].status === "fulfilled"
        ? JSON.stringify(results[1].value.data, null, 2)
        : JSON.stringify(results[1].reason.response.data, null, 2)
    );

    console.log("\n=== Tests Complete ===");
  } catch (error) {
    console.error("Error running tests:", error.message);
  }
}

testAPI();
