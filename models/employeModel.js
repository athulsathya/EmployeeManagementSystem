const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  position: { type: String, required: true },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department",
    required: true,
  },
  salary: { type: Number, required: true },
});

employeeSchema.index({ department: 1, salary: -1 });

module.exports = mongoose.model("Employee", employeeSchema);
//  name of model   Name of schema.
