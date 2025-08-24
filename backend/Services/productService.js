const productRepository = require("../Repositories/productRepository");

const getAllProducts = async (req, res) => {
  try {
    const products = await productRepository.getProductsTable();

    res
      .status(200)
      .json({ success: true, message: "שליפת המוצרים בוצעה בהצלחה", products });
  } catch (err) {
    res.status(500).json({ success: false, message: "שגיאת שרת פנימית." });
  }
};

const getAllCategories = async (req, res) => {
  try {
    const categories = await productRepository.getProductscCategories();

    res.status(200).json({
      success: true,
      message: "שליפת הקטגוריות בוצעה בהצלחה",
      categories,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "שגיאת שרת פנימית." });
  }
};

const getProductQuantity = async (req, res) => {
  try {
    const productQuan = await productRepository.getProductStock(
      req.params.product_serialNumber
    );

    res.status(200).json({
      success: true,
      message: "קבלת מלאי המוצר התקבלה בהצלחה",
      productQuan,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "שגיאת שרת פנימית." });
  }
};
module.exports = {
  getAllProducts,
  getAllCategories,
  getProductQuantity,
};
