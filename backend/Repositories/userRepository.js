const db = require("../db.js");

const findUserByEmailAndPassword = async (email, password) => {
  const result = await db.query(
    "SELECT * FROM users WHERE email = $1 AND password = $2",
    [email, password]
  );
  return result.rows[0];
};

const registerNewUser = async (
  username,
  email,
  password,
  city,
  street,
  street_number,
  phoneNumber
) => {
  const existingUser = await db.query(
    "SELECT * FROM users WHERE username = $1 OR email = $2",
    [username, email]
  );

  if (existingUser.rows.length > 0) {
    throw new Error("משתמש קיים כבר עם שם המשתמש או המייל הזה.");
  }

  const result = await db.query(
    "INSERT INTO users(username, email, password, city, street, street_number,phone_number) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING username",
    [username, email, password, city, street, street_number, phoneNumber]
  );

  return { success: true, username: result.rows[0].username };
};

const getUserByEmail = async (email) => {
  const result = await db.query("SELECT * FROM USERS WHERE email= $1", [email]);

  return { seccess: true, user: result.rows[0] };
};

const insertEmptyValueInChart = async (email, detail, newValue) => {
  const result = await db.query(
    `UPDATE users SET ${detail} = $1 WHERE email = $2`,
    [newValue, email]
  );
  return { success: true };
};
module.exports = {
  findUserByEmailAndPassword,
  registerNewUser,
  getUserByEmail,
  insertEmptyValueInChart,
};
