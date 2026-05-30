// const http = require("http");

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/plain" });
//   res.end("Hello, World from Node.js!");
// });

// server.listen(5000, () => {
//   console.log("Server is running on port 5000");
// });

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const mongoose = require("mongoose");

const userRoutes = require("./routes/userRoute");
const productRoutes = require("./routes/productRoutes");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

console.log("Port:", process.env.PORT);

const PORT = process.env.PORT;
const mongoURI = process.env.mongoURI;

// app.get("/", (req, res) => {
//   res.send("Hello, World from Express!");
// });

app.use("/api", userRoutes);
app.use("/api", productRoutes);

mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB", error);
  });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// select * from users where id = 1;
// UserSchema.findById(1);
