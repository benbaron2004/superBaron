import axios from "axios";

const SERVER_URL = "http://localhost:3000";

export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(`${SERVER_URL}/users/login`, {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false, message: "שגיאה בחיבור לשרת" };
    }
  }
};
export const registerUser = async (form) => {
  try {
    const response = await axios.post(`${SERVER_URL}/users/register`, {
      username: form.username,
      email: form.email,
      password: form.password,
      city: form.address.city,
      street: form.address.street,
      street_number: Number(form.address.street_number),
      phoneNumber: form.phoneNumber,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 409) {
      console.error("User already exists:", error.response.data.message);
      throw new Error("משתמש קיים כבר עם שם המשתמש או המייל הזה.");
    } else {
      console.error("Error adding user:", error);
      throw new Error("שגיאה בהוספת משתמש.בעיה בשרת");
    }
  }
};
export const getProducts = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/products/getProducts`);
    return response.data;
  } catch (error) {
    console.error("Error get products", error);
    throw new Error("שגיאה בקבלת המוצרים");
  }
};

export const getUserByEmail = async (email) => {
  try {
    const response = await axios.get(`${SERVER_URL}/users/getUserByEmail`, {
      params: { email },
    });
    return response.data;
  } catch (error) {
    console.error("Error get User Info", error);
    throw new Error("שגיאה בקבלת מידע המשתמש");
  }
};

export const getCategories = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/products/getCategories`);
    return response.data;
  } catch (error) {
    console.error("Error get User Info", error);
    throw new Error("שגיאה בקבלת הקטגוריות ");
  }
};

export const newOrder = async ({ orderData, itemsInOrder }) => {
  try {
    const response = await axios.post(`${SERVER_URL}/orders/makeOrder`, {
      orderData,
      itemsInOrder,
    });

    return response.data;
  } catch (error) {
    console.error("Error finish order:", error);
    throw new Error("שגיאה בהשלמת הזמנה.בעיה בשרת");
  }
};

export const getOrdersDataByEmail = async (email) => {
  try {
    const response = await axios.get(`${SERVER_URL}/orders/getOrdersByEmail`, {
      params: { email: email },
    });
    return response.data;
  } catch (error) {
    console.error("Error get orders Info", error);
    throw new Error("שגיאה בקבלת הזמנות המשתמש");
  }
};

export const insertEmptyValue = async (email, detail, newValue) => {
  try {
    const response = await axios.post(`${SERVER_URL}/users/insertNewValue`, {
      email: email,
      detail: detail,
      newValue: newValue,
    });

    return response.data;
  } catch (error) {
    console.error("Error insert new value:", error);
    throw new Error("שגיאה בהכנסת ערך ריק.בעיה בשרת");
  }
};

export const getCities = async () => {
  let allCities = [];
  let offset = 0;
  const limit = 1000; // אתה יכול להגדיל את זה בהתאם לצורך

  try {
    while (true) {
      const response = await axios.get(
        `https://data.gov.il/api/3/action/datastore_search?resource_id=5c78e9fa-c2e2-4771-93ff-7f400a12f7ba&offset=${offset}&limit=${limit}`
      );

      const cities = response.data.result.records.map(
        (city) => city["שם_ישוב"]
      );

      if (cities.length === 0) {
        break; // יוצאים מהלולאה כאשר אין עוד ערים
      }

      allCities = [...allCities, ...cities];
      offset += limit; // מעדכן את ה-offset להמשך השאילתות
    }

    return allCities;
  } catch (error) {
    console.error("Error fetching cities:", error);
    throw new Error("בעיה בשרת בעת קבלת הערים");
  }
};

export const getStreetsByCity = async (cityName) => {
  const streets = [];
  let offset = 0;
  const limit = 1000;
  let totalRecords;

  do {
    try {
      const response = await axios.get(
        `https://data.gov.il/api/3/action/datastore_search?resource_id=9ad3862c-8391-4b2f-84a4-2d4c68625f4b&offset=${offset}&limit=${limit}`
      );

      const records = response.data.result.records;
      streets.push(
        ...records.filter((street) => street["שם_ישוב"] === cityName)
      );

      totalRecords = response.data.result.total; // מקבל את מספר התוצאות הכולל
      offset += limit; // מעדכן את ה-offset לבקשה הבאה
    } catch (error) {
      console.error("Error fetching streets:", error);
      throw new Error("בעיה בשרת בעת קבלת הרחובות");
    }
  } while (offset < totalRecords);

  return streets;
};

export const getProductStockNumber = async (product_serialNumber) => {
  try {
    const response = await axios.get(
      `${SERVER_URL}/products/getProductStock/${product_serialNumber}`
    );
    return response.data;
  } catch (error) {
    console.log("Error checking stock:", error);
    throw new Error("שגיאה בקבלת מלאי המוצר ");
  }
};
