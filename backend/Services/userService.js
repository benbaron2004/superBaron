const userRepository = require("../Repositories/userRepository");

const checkIfThereIsUser = async (req, res) => {
  try {
    const user = await userRepository.findUserByEmailAndPassword(
      req.body.email,
      req.body.password
    );

    if (user) {
      res.status(200).json({ success: true, message: "התחברת בהצלחה!" });
    } else {
      res
        .status(401)
        .json({ success: false, message: "כתובת מייל או סיסמא שגויים" });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: "שגיאת שרת פנימית." });
  }
};

const resgisterNewUser = async (req, res) => {
  try {
    const addUser = await userRepository.registerNewUser(
      req.body.username,
      req.body.email,
      req.body.password,
      req.body.city,
      req.body.street,
      req.body.street_number,
      req.body.phoneNumber
    );
    res.status(200).json({
      success: true,
      message: "משתמש חדש נוסף בהצלחה",
      userId: addUser.userId,
    });
  } catch (err) {
    if (err.message === "משתמש קיים כבר עם שם המשתמש או המייל הזה.") {
      res.status(409).json({ success: false, message: err.message });
    } else {
      res.status(500).json({ success: false, message: "שגיאת שרת פנימית." });
    }
  }
};

const getUserByEmail = async (req, res) => {
  try {
    const getUser = await userRepository.getUserByEmail(req.query.email);

    res.status(200).json({
      success: true,
      message: "קבלת הנתונים בוצעה בהצלחה",
      user: getUser,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "שגיאת שרת פנימית." });
  }
};

const insertNewValue = async (req, res) => {
  try {
    const insertValue = await userRepository.insertEmptyValueInChart(
      req.body.email,
      req.body.detail,
      req.body.newValue
    );

    res.status(200).json({
      success: true,
      message: "הכנסת הנתון החדש בוצעה בהצלחה",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "שגיאת שרת פנימית." });
  }
};

module.exports = {
  checkIfThereIsUser,
  resgisterNewUser,
  getUserByEmail,
  insertNewValue,
};
