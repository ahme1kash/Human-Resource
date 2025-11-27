import clientApi from "../utils/client";

async function getAllEmployees() {
    const res = await clientApi.get("/employee/getAllEmployees");
    return res.data;
}

async function addEmployee(data) {
    const res = await clientApi.post("/employee/addEmployee", data);
    return res.data;
}

async function updateEmployee(id, data) {
    const res = await clientApi.put(`/employee/updateEmployeeRecord/${id}`, data);
    return res.data;
}

async function deleteEmployee(id) {
    const res = await clientApi.delete(`/employee/deleteEmployee/${id}`);
    return res.data;
}

export { getAllEmployees, addEmployee, updateEmployee, deleteEmployee };
