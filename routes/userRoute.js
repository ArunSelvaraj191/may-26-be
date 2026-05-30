const router = require("express").Router();
const bcrypt = require("bcrypt");
const UserModel = require("../models/userSchema");
const jwt = require("jsonwebtoken");
// import express from "express";

// const users = [
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" },
//   { id: 3, name: "Charlie" },
// ];

const verifyUser = async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    const secret = process.env.JWT_SECRET;
    console.log("token ::", token, secret);
    const decode = await jwt.verify(token, secret);
    console.log("decode =>", decode);
    if (decode) {
      next();
    } else {
      req.status(401).json({ message: "JWT Invalid" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to Login" });
  }
};

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Email ::", email);
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }
    console.log("user :::", user);
    const isMatch = await bcrypt.compare(password, user.password);
    console.log("ismatch =>", isMatch);
    if (!isMatch) {
      res.status(401).json({ message: "Password not valid" });
    }
    const secret = process.env.JWT_SECRET;
    console.log("Secret :::", secret);
    const token = await jwt.sign(
      { userId: user._id, email: user.email },
      secret,
      { expiresIn: "1h" },
    );
    console.log("token ::", token);
    res.json({ data: user, message: "Login Successfully", token });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to Login" });
  }
});

router.get("/users", verifyUser, async (req, res) => {
  try {
    // res.json(users);
    const users = await UserModel.find();
    return res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to get user" });
  }
});

router.post("/users", async (req, res) => {
  try {
    ``;
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new UserModel({ username, email, password: hashPassword });
    await newUser.save();
    res.status(201).json({ message: "New User Created", data: newUser });
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
});

router.put("/users/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const updatedUser = await UserModel.findByIdAndUpdate(userId, req.body);
    res
      .status(200)
      .json({ message: "User updated successfully", data: updatedUser });
  } catch (error) {
    res.status(500).json({ error: "Failed to update user" });
  }
});

router.delete("/users/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const deletedUser = await UserModel.findByIdAndDelete(userId);
    res
      .status(200)
      .json({ message: "User Deleted successfully", data: deletedUser });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete user" });
  }
});

// export default router;
module.exports = router;
