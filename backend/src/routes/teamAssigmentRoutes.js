const express = require("express");
const router = express.Router();
const getUserMiddleware = require("../middlewares/authMiddleware");

const {
  getTeams,
  getEmployeesByTeam,
  getEmployeesNotInSelectedTeam,
  addEmployeeToTeam,
  removeEmployeeFromTeam,
} = require("../controllers/teamAssignmentControllers");

router.get("/teams", getUserMiddleware, getTeams);

router.get("/team/:teamId", getUserMiddleware, getEmployeesByTeam);

router.get("/available", getUserMiddleware, getEmployeesNotInSelectedTeam);

router.post("/add/:teamId", getUserMiddleware, addEmployeeToTeam);

router.delete(
  "/remove/:teamId/:employeeId",
  getUserMiddleware,
  removeEmployeeFromTeam,
);

module.exports = router;
