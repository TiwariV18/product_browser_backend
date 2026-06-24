const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    project: "Product Browser API",
    endpoints: {
      products: "/products"
    }
  });
});

app.use("/products", productRoutes);

module.exports = app;