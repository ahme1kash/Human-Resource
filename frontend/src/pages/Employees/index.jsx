import React, { useEffect, useState } from "react";
import "./index.css";
import { Audio } from 'react-loader-spinner'
import { getAllEmployees, addEmployee, updateEmployee, deleteEmployee } from "../../api/employees";

function Employees() {
    const [loading,setLoading] = useState(false)
    const [employees, setEmployees] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    async function loadEmployees() {
        setLoading(true);
        const res = await getAllEmployees();
        setEmployees(res.data);
        setLoading(false)
    }

    useEffect(() => {
        loadEmployees();
    }, []);

    function openAddForm() {
        setEditing(null);
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
        setShowForm(true);
    }

    function openEditForm(employee) {
        setEditing(employee.id);
        setFirstName(employee.first_name);
        setLastName(employee.last_name);
        setEmail(employee.email);
        setPhone(employee.phone);
        setShowForm(true);
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (editing) {
            await updateEmployee(editing, { first_name: firstName, last_name: lastName, email, phone });
        } else {
            await addEmployee({ first_name: firstName, last_name: lastName, email, phone });
        }

        setShowForm(false);
        loadEmployees();
    }

    async function handleDelete(id) {
        if (window.confirm("Are you sure?")) {
            await deleteEmployee(id);
            loadEmployees();
        }
    }

    return (
        <div className="employees-container">
            <div className="header-row">
                <h2>Employees</h2>
                <button className="add-btn" onClick={openAddForm}>Add Employee</button>
            </div>

            {
                loading === true ?(
                <Audio
                    height="80"
                    width="80"
                    color="#4fa94d"
                    ariaLabel="audio-loading"
                    wrapperStyle={{}}
                    wrapperClass="wrapper-class"
                    visible={true}
                />
            ):(



                    <table className="emp-table">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Action</th>
                        </tr>
                        </thead>

                        <tbody>
                        {employees.map((employee) => (
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.first_name}</td>
                                <td>{employee.last_name}</td>
                                <td>{employee.email}</td>
                                <td>{employee.phone}</td>
                                <td>
                                    <button className="edit-btn" onClick={() => openEditForm(employee)}>Edit</button>
                                    <button className="del-btn" onClick={() => handleDelete(employee.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                )
            }

                    {showForm && (
                        <div className="form-container">
                        <div className="form-box">
                            <h3>{editing ? "Edit Employee" : "Add Employee"}</h3>

                            <form onSubmit={handleSubmit}>
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    required
                                />

                                <input
                                    type="text"
                                    placeholder="Last Name"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    required
                                />

                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />

                                <input
                                    type="text"
                                    placeholder="Phone"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />

                                <button type="submit" className="submit-btn">
                                    {editing ? "Update" : "Add"}
                                </button>

                                <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>
                                    Cancel
                                </button>
                            </form>
                        </div>
                        </div>
                    )}
                </div>
            )



}

export default Employees;
