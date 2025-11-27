import React, { useEffect, useState } from "react";
import "./index.css";
import { getAllTeams } from "../../api/teams";
import { getTeamEmployees, getEmployeesNotInTeam, addEmployeeToTeam, removeEmployeeFromTeam } from "../../api/assignments";

function TeamAssignment() {
    const [teams, setTeams] = useState([]);
    const [selectedTeam, setSelectedTeam] = useState("");

    const [teamEmployees, setTeamEmployees] = useState([]);
    const [availableEmployees, setAvailableEmployees] = useState([]);
    const [newEmployee, setNewEmployee] = useState("");

    async function loadTeams() {
        const res = await getAllTeams();
        setTeams(res.data);
    }

    async function loadTeamData(teamId) {
        const teamRes = await getTeamEmployees(teamId);
        setTeamEmployees(teamRes.data);

        const availRes = await getEmployeesNotInTeam(teamId);
        setAvailableEmployees(availRes.data);
    }

    useEffect(() => {
        loadTeams();
    }, []);

    function handleTeamSelect(e) {
        const teamId = e.target.value;
        setSelectedTeam(teamId);
        if (teamId) loadTeamData(teamId);
    }

    async function handleAssign() {
        if (!newEmployee) return;
        await addEmployeeToTeam(selectedTeam, newEmployee);
        setNewEmployee("");
        loadTeamData(selectedTeam);
    }

    async function handleRevoke(empId) {
        await removeEmployeeFromTeam(selectedTeam, empId);
        loadTeamData(selectedTeam);
    }

    return (
        <div className="assign-container">
            <h2>Team Assignment</h2>

            <div className="team-select-row">
                <span>Select Team:</span>
                <select value={selectedTeam} onChange={handleTeamSelect}>
                    <option value="">Select the team</option>
                    {teams.map((t) => (
                        <option key={t.id} value={t.id}>{t.org_name}</option>
                    ))}
                </select>
            </div>

            {selectedTeam && (
                <>
                    <h3>All Employees in this Team</h3>

                    <table className="assign-table">
                        <thead>
                        <tr>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Access Control</th>
                        </tr>
                        </thead>
                        <tbody>
                        {teamEmployees.map((emp) => (
                            <tr key={emp.id}>
                                <td>{emp.first_name}</td>
                                <td>{emp.last_name}</td>
                                <td>
                                    <button className="revoke-btn" onClick={() => handleRevoke(emp.id)}>
                                        Revoke
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    <hr />

                    <h3>Add New Employee To Team</h3>

                    <div className="add-row">
                        <select
                            value={newEmployee}
                            onChange={(e) => setNewEmployee(e.target.value)}
                        >
                            <option value="">Select Employee</option>
                            {availableEmployees.map((emp) => (
                                <option key={emp.id} value={emp.id}>
                                    {emp.first_name} {emp.last_name}
                                </option>
                            ))}
                        </select>

                        <button className="assign-btn" onClick={handleAssign}>
                            Assign
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default TeamAssignment;
