const { Employee } = require("../models/index");
const logAction = require("../utils/logAction")

// Add new employee
async function addNewEmployee(req, res) {
    try {
        const { first_name, last_name, email, phone } = req.body;
        console.log("Line 7",req.body,req.user.organisation_id  )

        const newEmployee = await Employee.create({
            first_name,
            last_name,
            email,
            phone,
            organisation_id: req.user.organisation_id
        });
        // directly taking data from middleware after successful login from req body
        await logAction(
            req.user.organisation_id,
            req.user.id,
            "New Employee Created",
            { employee_id: newEmployee.id }
        );
        return res.status(201).json({ message: "Employee created", data: newEmployee });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Get all employees for logged-in user’s organisation
async function getAllEmployees(req, res) {
    try {
        const employees = await Employee.findAll({
            where: { organisation_id: req.user.organisation_id }
        });
        await logAction(
            req.user.organisation_id,
            req.user.id,
            "All Employees of organisation fetched",
            { }
        );
        return res.json({ data: employees });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Update employee record
async function updateEmployeeRecord(req, res) {
    try {
        const {id} = req.params
        const { first_name, last_name, email, phone } = req.body;
        console.log(req.body)
        const employee = await Employee.findOne({
            where: {
                id,
                organisation_id: req.user.organisation_id   // prevent cross-org editing
            }
        });

        if (!employee) {
            return res.status(404).json({ error: "Employee not found" });
        }
        await employee.update({ first_name, last_name, email, phone });
        await logAction(
            req.user.organisation_id,
            req.user.id,
            "Employee data updated",
            { employee_id:id}
        );

        return res.json({ message: "Employee updated", data: employee });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Delete employee
async function deleteExistingEmployee(req, res) {
    try {
        console.log("delete api logic",req.params)
        const { id } = req.params;

        const employee = await Employee.findOne({
            where: {
                id,
                organisation_id: req.user.organisation_id
            }
        });

        if (!employee) {
            return res.status(404).json({ error: "Employee not found" });
        }
        await logAction(
            req.user.organisation_id,
            req.user.id,
            "Employee data deleted",
            { employee_id:id}
        );

        await employee.destroy();

        res.json({ message: "Employee deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    addNewEmployee,
    deleteExistingEmployee,
    updateEmployeeRecord,
    getAllEmployees
};
