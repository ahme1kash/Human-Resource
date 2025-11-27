import React, { useEffect, useState } from "react";
import "./index.css";
import { getAllEmployees } from "../../api/employees";
import { getAllTeams } from "../../api/teams";


function Dashboard() {
    const [totalEmployees, setTotalEmployees] = useState(0);
    const [totalTeams, setTotalTeams] = useState(0);


    async function loadDashboard() {


        const empRes = await getAllEmployees();
        const teamRes = await getAllTeams();
       console.log("17",empRes,teamRes)
        setTotalEmployees(empRes.data.length);
        setTotalTeams(teamRes.data.length);
    }

    useEffect(() => {
        loadDashboard()
    }, []);

    return (
        <div className="dashboard-container">
            <h2 className="welcome-text">
                Welcome to HRMS application
            </h2>

            <div className="stats-box">
                <div className="card">
                    <h3>Total Employees</h3>
                    <p>{totalEmployees}</p>
                </div>

                <div className="card">
                    <h3>Total Teams</h3>
                    <p>{totalTeams}</p>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
