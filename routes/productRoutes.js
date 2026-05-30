const router = require("express").Router();

const products = [
  { id: 1, name: "Product A", price: 10.99 },
  { id: 2, name: "Product B", price: 19.99 },
  { id: 3, name: "Product C", price: 5.99 },
];

const sampleMiddleware = (req, res, next) => {
  console.log("Sample middleware executed");
  const isAuthenticated = true; // Simulate authentication check
  if (isAuthenticated) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
};

router.get("/products", sampleMiddleware, (req, res) => {
  try {
    console.log("Fetching products...");
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
