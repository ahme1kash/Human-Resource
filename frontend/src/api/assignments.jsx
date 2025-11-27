import clientApi from "../utils/client";

// 1. Get all teams
async function getTeams() {
    const res = await clientApi.get("/teamAssigment/team");
    return res.data;
}

// 2. Get employees in a specific team
async function getTeamEmployees(teamId) {
    const res = await clientApi.get(`/teamAssigment/employees/${teamId}`);
    return res.data;
}

// 3. Employees NOT in the selected team
async function getEmployeesNotInTeam(teamId) {
    console.log("I am called")
    const res = await clientApi.get(`/teamAssigment/team/${teamId}/employees`);
    return res.data;
}

// 4. Add employee to team
async function addEmployeeToTeam(teamId, employee_id) {
    const res = await clientApi.post(`/teamAssigment/team/${teamId}/assign`, {
        employee_id
    });
    return res.data;
}

// 5. Remove employee from team
async function removeEmployeeFromTeam(teamId, employeeId) {
    const res = await clientApi.delete(
        `/teamAssigment/team/${teamId}/remove/${employeeId}`
    );
    return res.data;
}

export {
    getTeams,
    getTeamEmployees,
    getEmployeesNotInTeam,
    addEmployeeToTeam,
    removeEmployeeFromTeam
};
