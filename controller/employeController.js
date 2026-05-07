const Employee = require("../models/employeModel");

exports.createEmployee = async (req, res) => {
  const { name, email, position, department, salary } = req.body;

  if (!name || !email || !position || !department || !salary) {
    return res.status(400).json({ message: "All field is required" });
  }
  try {
    const newEmployee = new Employee({
      name,
      email,
      position,
      department,
      salary,
    });
    await newEmployee.save();
    return res.status(200).json({ message: "success", employee: newEmployee });
  } catch (err) {
    return res.status(500).json({ message: "server error" });
  }
};

// Getting employee
exports.getEmployee = async (req, res) => {
  try {
    const employee = await Employee.find();
    return res.status(200).json({ message: "success", data: employee });
  } catch (err) {
    return res.status(400).json({ message: `server error ${err.message}` });
  }
};

// Update employee
exports.updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedEmployee = await Employee.findByIdAndUpdate(id, req.body);
    if (!updatedEmployee) {
      res.status(400).json({ message: "Employee not found" });
    } else {
      return res
        .status(200)
        .json({ message: "success", data: updatedEmployee });
    }
  } catch (err) {
    return res.status(400).json({ message: `server error ${err.message}` });
  }
};

// Deleting
exports.deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEmployee = await Employee.findByIdAndDelete(id, req.body);
    if (!deletedEmployee) {
      res.status(400).json({ message: "Employee not found" });
    } else {
      return res
        .status(200)
        .json({ message: "successfully Delected", data: deletedEmployee });
    }
  } catch (err) {
    return res.status(400).json({ message: `server error ${err.message}` });
  }
};

exports.totalEmployee = async (req, res) => {
  try {
    const result = await Employee.aggregate([{ $count: "totalEmployees" }]);
    return res.status(200).json({ message: "success", data: result });
  } catch (err) {
    return res.status(400).json({ message: `server error ${err.message}` });
  }
};
