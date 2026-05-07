const express = require("express");
const router = express.Router();
const employeController = require("../controller/employeController");

router.post("/employees", employeController.createEmployee);
router.get("/employees", employeController.getEmployee);
router.put("/employees/:id", employeController.updateEmployee);
router.delete("/employees/:id", employeController.deleteEmployee);
router.get("/employees/count", employeController.totalEmployee);

module.exports = router;
