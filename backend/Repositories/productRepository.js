const db = require("../db.js");

const getProductsTable = async () => {
  const result = await db.query("SELECT * FROM products");
  return result;
};

const getProductscCategories = async () => {
  const result = await db.query("SELECT DISTINCT category from products");
  return result;
};

const getProductStock = async (product_serialNumber) => {
  const result = await db.query(
    "SELECT stock_quantity FROM products WHERE serial_number = $1",
    [product_serialNumber]
  );

  return result.rows[0].stock_quantity;
};

module.exports = {
  getProductsTable,
  getProductscCategories,
  getProductStock,
};
