const express = require("express");
const router = express.Router();
const { addNewTeam, deleteExistingTeam,updateTeamRecord,getAllTeams } = require("../controllers/teamControllers");
const getUserMiddleware = require("../middlewares/authMiddleware");
router.post("/addTeam", getUserMiddleware, addNewTeam)
router.get("/getTeams", getUserMiddleware, getAllTeams)
router.delete("/deleteTeam/:id", getUserMiddleware, deleteExistingTeam)
router.put("/updateTeamRecord/:id", getUserMiddleware, updateTeamRecord)
module.exports = router