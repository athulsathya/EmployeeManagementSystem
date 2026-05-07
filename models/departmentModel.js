const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  location: String,
});

module.exports = mongoose.model("Department", departmentSchema);
