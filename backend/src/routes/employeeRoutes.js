const express = require("express");
const router = express.Router();
const { addNewEmployee, deleteExistingEmployee,updateEmployeeRecord,getAllEmployees } = require("../controllers/employeeControllers");
const getUserMiddleware = require("../middlewares/authMiddleware");
router.post("/addEmployee", getUserMiddleware, addNewEmployee)
router.get("/getAllEmployees", getUserMiddleware, getAllEmployees)
router.delete("/deleteEmployee/:id", getUserMiddleware, deleteExistingEmployee)
router.put("/updateEmployeeRecord/:id", getUserMiddleware, updateEmployeeRecord)
module.exports = router