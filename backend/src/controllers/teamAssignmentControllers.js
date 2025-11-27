const { Employee, Team, EmployeeTeam } = require("../models");
const logAction = require("../utils/logAction");

// 1. Get all teams
async function getTeams(req, res) {
    try {
        const teams = await Team.findAll({
            where: { organisation_id: req.user.organisation_id },
            order: [["id", "ASC"]],
        });

        await logAction(
            req.user.organisation_id,
            req.user.id,
            "Teams fetched",
            {}
        );

        return res.json({ data: teams });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// 2. Get employees of selected team
async function getEmployeesByTeam(req, res) {
    try {
        const { teamId } = req.params;

        const team = await Team.findOne({
            where: {
                id: teamId,
                organisation_id: req.user.organisation_id,
            },
            include: [
                { model: Employee, through: { attributes: [] } }
            ],
            order: [[Employee, "id", "ASC"]],
        });

        if (!team) return res.status(404).json({ error: "Team not found" });

        await logAction(
            req.user.organisation_id,
            req.user.id,
            "Team employees fetched",
            { teamId }
        );

        return res.json({ data: team.Employees });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// 3. Employees NOT in selected team
async function getEmployeesNotInSelectedTeam(req, res) {
    try {
        const { team_id } = req.query;
        console.log(team_id)

        if (!team_id) {
            return res.status(400).json({ error: "team_id is required" });
        }

        const allEmployees = await Employee.findAll({
            where: { organisation_id: req.user.organisation_id }
        });

        const teamEmployees = await Employee.findAll({
            include: {
                model: Team,
                where: { id: team_id }
            }
        });

        const teamEmployeeIds = teamEmployees.map(e => e.id);

        const availableEmployees = allEmployees.filter(
            e => !teamEmployeeIds.includes(e.id)
        );

        await logAction(
            req.user.organisation_id,
            req.user.id,
            "Available employees fetched",
            { team_id }
        );

        return res.json({ data: availableEmployees });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// 4. Add employee to team
async function addEmployeeToTeam(req, res) {
    try {
        const { teamId } = req.params;
        const { employee_id } = req.body;

        const team = await Team.findOne({
            where: {
                id: teamId,
                organisation_id: req.user.organisation_id,
            },
        });

        if (!team) return res.status(404).json({ error: "Team not found" });

        const employee = await Employee.findOne({
            where: {
                id: employee_id,
                organisation_id: req.user.organisation_id,
            },
        });

        if (!employee)
            return res.status(404).json({ error: "Employee not found" });

        const assignment = await EmployeeTeam.create({
            employee_id,
            team_id: teamId,
        });

        await logAction(
            req.user.organisation_id,
            req.user.id,
            "Employee assigned to team",
            { employee_id, teamId }
        );

        return res.json({ message: "Employee added to team", data: assignment });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// 5. Remove employee from team
async function removeEmployeeFromTeam(req, res) {
    try {
        const { teamId, employeeId } = req.params;

        const assignment = await EmployeeTeam.findOne({
            where: { team_id: teamId, employee_id: employeeId },
        });

        if (!assignment) {
            return res.status(404).json({ error: "Assignment not found" });
        }

        await assignment.destroy();

        await logAction(
            req.user.organisation_id,
            req.user.id,
            "Employee removed from team",
            { employeeId, teamId }
        );

        return res.json({ message: "Employee removed from team" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    getTeams,
    getEmployeesByTeam,
    getEmployeesNotInSelectedTeam,
    addEmployeeToTeam,
    removeEmployeeFromTeam,
};
