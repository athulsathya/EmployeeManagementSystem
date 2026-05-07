const Department = require("../models/departmentModel");

exports.getDepartment = async (req, res) => {
  try {
    const department = await Department.find();
    return res.status(200).json({ message: "success", data: department });
  } catch (err) {
    return res.status(400).json({ message: `server error ${err.message}` });
  }
};

exports.createDepartment = async (req, res) => {
  try {
    const newDept = new Department(req.body);
    await newDept.save();
    return res.status(200).json({ message: "success", department: newDept });
  } catch (err) {
    return res.status(500).json({ message: "server error" });
  }
};
