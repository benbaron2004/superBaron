const express = require("express");
const app = express();
const dotenv = require("dotenv");
const cors = require("cors");
const userRoutes = require("./Routers/userRoute.js");
const productRoutes = require("./Routers/productRoute.js");
const orderRoutes = require("./Routers/orderRoute.js");

dotenv.config();
// app.use(cors());

// הגדרת CORS
const corsOptions = {
  origin: ['http://localhost:8080', 'http://192.168.7.10:8080'], 
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to the API!");
})

app.use("/users", userRoutes);

app.use("/products", productRoutes);

app.use("/orders", orderRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://0.0.0.0:${PORT}`);
});

