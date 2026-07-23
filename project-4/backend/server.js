const express = require("express");

const app = express();

const PORT = process.env.PORT || 5500;

app.use(express.json());

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    category: "Electronics",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 99.99,
    category: "Electronics",
  },
  {
    id: 3,
    name: "Coffee Mug",
    price: 14.99,
    category: "Home",
  },
  {
    id: 4,
    name: "Laptop Stand",
    price: 39.99,
    category: "Office",
  },
];

app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "Backend is running",
  });
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find(
    (item) => item.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.json(product);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend server is running on port ${PORT}`);
});