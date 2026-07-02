const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: String,

    email: {
      type: String,
      unique: true,
      sparse: true,
    },

    password: String,

    age: String,
    weight: String,
    height: String,
    gender: String,
    goal: String,

    water: Number,
    sleep: String,
    mood: String,
    habits: Array,
    nutrition: Object,
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);