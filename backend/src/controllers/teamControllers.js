const { Team } = require("../models/index");
const logAction = require("../utils/logAction")
async function addNewTeam(req, res) {
    try {
        const { org_name, description } = req.body;
        console.log("6",req.body)
        const newTeam = await Team.create({
            org_name,
            description,
            organisation_id: req.user.organisation_id
        });
        await logAction(
            req.user.organisation_id,
            req.user.id,
            "New Team Created",
            { team_id: newTeam.id }
        );
        return res.status(201).json({ message: "Team created", data: newTeam });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Get all teams for logged-in user
async function getAllTeams(req, res) {
    try {
        const teams = await Team.findAll({
            where: {
                organisation_id: req.user.organisation_id
            }
        });
        console.log("27",teams)
        // await logAction(
        //     req.user.organisation_id,
        //     req.user.id,
        //     "Fetched All teams of an Organisation to which logged in user belongs",
        //     {  }
        // );
        return res.json({ data: teams });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Update team
async function updateTeamRecord(req, res) {
    try {
        const { id } = req.params;
        const { org_name, description } = req.body;

        const team = await Team.findOne({
            where: {
                id,
                organisation_id: req.user.organisation_id   // avoid editing other org’s teams
            }
        });

        if (!team) {
            return res.status(404).json({ error: "Team not found" });
        }

        await team.update({ org_name, description });
        await logAction(
            req.user.organisation_id,
            req.user.id,
            "Updated Record of table Team",
            { team_id:id }
        );

        return res.json({ message: "Team updated", data: team });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Delete team
async function deleteExistingTeam(req, res) {
    try {
        const { id } = req.params;

        const team = await Team.findOne({
            where: {
                id,
                organisation_id: req.user.organisation_id
            }
        });

        if (!team) {
            return res.status(404).json({ error: "Team not found" });
        }

        await team.destroy();
        await logAction(
            req.user.organisation_id,
            req.user.id,
            "Deleted a record from Team table",
            { team_id:id }
        );
        return res.json({ message: "Team deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    addNewTeam,
    getAllTeams,
    updateTeamRecord,
    deleteExistingTeam
};
