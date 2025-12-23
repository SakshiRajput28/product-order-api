require("dotenv").config();
const express = require("express");


const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");


const app = express();
app.use(express.json());


app.use("/login1", authRoutes);
app.use("/products1", productRoutes);
app.use("/orders1", orderRoutes);


app.listen(process.env.PORT, () => {
console.log(`Server running on port ${process.env.PORT}`);
});