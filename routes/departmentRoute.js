const express = require("express");
const router = express.Router();
const departmentController = require("../controller/departmentController");

router.post("/department", departmentController.getDepartment);
router.get("/department", departmentController.createDepartment);

module.exports = router;
