import React, { useEffect, useState } from "react";
import "./index.css";
import { Link, useNavigate } from "react-router-dom";
import hrms from  "../../assets/human-resources.png"
import { logoutUser, getCurrentUser } from "../../api/auth";

function Navbar() {
    const navigate = useNavigate();
    const [adminName, setAdminName] = useState("");

    useEffect(() => {
        async function loadUser() {
            try {
                const user = await getCurrentUser();
                setAdminName(user.admin_name);
            } catch {
                // token invalid → redirect to login
                navigate("/");
            }
        }
        loadUser();
    }, [navigate]);

    async function handleLogout() {
        await logoutUser();
        navigate("/");
    }

    return (
        <div className="navbar">
            <div className="nav-left">


                <img className="hrms-logo" src={hrms} alt="human resource"/>
                <Link className='home-link' to="/dashboard"  >
                    HRMS
                </Link>
            </div>


            <div className="nav-center">
                <Link to="/employees">Employees</Link>
                <Link to="/teams">Teams</Link>
                <Link to="/assignments">Assign</Link>
            </div>

            <div className="nav-right">
                <span className="admin-name">{adminName}</span>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
        </div>
    );
}

export default Navbar;
