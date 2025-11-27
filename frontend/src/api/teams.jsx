import clientApi from "../utils/client";

async function getAllTeams() {
    const res = await clientApi.get("/team/getTeams");
    return res.data;
}

async function addTeam(data) {
    const res = await clientApi.post("/team/addTeam", data);
    return res.data;
}

async function updateTeam(id, data) {
    const res = await clientApi.put(`/team/updateTeamRecord/${id}`, data);
    return res.data;
}

async function deleteTeam(id) {
    const res = await clientApi.delete(`/team/deleteTeam/${id}`);
    return res.data;
}

export { getAllTeams, addTeam, updateTeam, deleteTeam };
