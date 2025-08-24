const db = require("../db.js");

const makeNewOrder = async ({ orderData, itemsInOrder }) => {
  const result = await db.query(
    "INSERT INTO orders (order_date, customer_email, city, street, street_number) VALUES ($1, $2, $3, $4, $5) RETURNING order_number",
    [
      orderData.order_date,
      orderData.customer_email,
      orderData.city,
      orderData.street,
      orderData.street_number,
    ]
  );
  const order_number = result.rows[0].order_number;

  for (const item of itemsInOrder) {
    await db.query(
      "INSERT INTO order_items (order_number, product_id, quantity, item_price, total_item_price) VALUES ($1,$2,$3,$4,$5)",
      [
        order_number,
        item.product_id,
        item.quantity,
        item.item_price,
        item.total_item_price,
      ]
    );

    await db.query(
      "UPDATE products SET stock_quantity = stock_quantity -$1 WHERE serial_number=$2",
      [item.quantity, item.product_id]
    );
  }
  return { success: true, order_number: order_number };
};

const OrdersDataByEmail = async (email) => {
  const result = await db.query(
    "select o.*, oi.*, p.name FROM orders o INNER JOIN order_items oi ON o.order_number = oi.order_number INNER JOIN products p ON p.serial_number = oi.product_id WHERE o.customer_email = $1 ",
    [email]
  );

  return { success: true, orders: result };
};

module.exports = {
  makeNewOrder,
  OrdersDataByEmail,
};
