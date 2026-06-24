const express = require("express");

const {
  getProducts
} = require("../controllers/productController");

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    status: "healthy"
  });
});

router.get("/", getProducts);

module.exports = router;