const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const User = require("./models/User");

const bcrypt = require("bcryptjs");

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((error) => console.log("MongoDB Error:", error));

app.get("/", (req, res) => {
  res.send("Aurora Backend API Running");
});

app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      age: "",
      weight: "",
      height: "",
      gender: "",
      goal: "",
      water: 0,
      sleep: "0h",
      mood: "",
      habits: [
        { name: "Morning Walk", done: false },
        { name: "Drink Water", done: false },
        { name: "Meditation", done: false },
        { name: "Stretching", done: false },
      ],
      nutrition: {
        calories: 1200,
        protein: 82,
        carbs: 180,
        fats: 52,
      },
    });

    res.json({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Register failed",
      error: error.message,
    });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    });
  }
});

// Save or update user health data
app.post("/api/user/save", async (req, res) => {
  try {
    console.log("SAVE API HIT:", req.body);

    const {
      name,
      age,
      weight,
      height,
      gender,
      goal,
      water,
      sleep,
      mood,
      habits,
      nutrition,
    } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const user = await User.findOneAndUpdate(
      { name: name.trim() },
      {
        name: name.trim(),
        age: age || "",
        weight: weight || "",
        height: height || "",
        gender: gender || "",
        goal: goal || "",
        water: water || 0,
        sleep: sleep || "0h",
        mood: mood || "",
        habits: habits || [],
        nutrition: nutrition || {
          calories: 1200,
          protein: 82,
          carbs: 180,
          fats: 52,
        },
      },
      {
        new: true,
        upsert: true,
      }
    );

    res.json({
      success: true,
      message: "User data saved successfully",
      user,
    });
  } catch (error) {
    console.log("SAVE ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Save failed",
      error: error.message,
    });
  }
});

// Get user health data
app.get("/api/user/:name", async (req, res) => {
  try {
    const user = await User.findOne({
      name: req.params.name,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Fetch failed",
      error: error.message,
    });
  }
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});
