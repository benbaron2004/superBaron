const orderRepository = require("../Repositories/orderRepository");

const makeOrder = async (req, res) => {
  try {
    const addOrder = await orderRepository.makeNewOrder(req.body);
    res.status(200).json({
      success: true,
      message: "הזמנה חדשה בוצעה בהצלחה",
      order_number: addOrder.order_number,
    });
  } catch (err) {
    console.error("Error making new order:", err);
    res.status(500).json({ success: false, message: "שגיאת שרת פנימית." });
  }
};

const getOrders = async (req, res) => {
  try {
    const getOrdersData = await orderRepository.OrdersDataByEmail(
      req.query.email
    );
    res.status(200).json({
      success: true,
      message: "קבלת ההזמנות בוצעה בהצלחה",
      orders: getOrdersData,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "שגיאת שרת פנימית" });
  }
};

module.exports = {
  makeOrder,
  getOrders,
};
