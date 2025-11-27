import React, { useEffect, useState } from "react";
import "./index.css";
import { getAllTeams, addTeam, updateTeam, deleteTeam } from "../../api/teams";
import { Audio } from 'react-loader-spinner'

function Teams() {
    const [loading, setLoading] = useState(false);
    const [teams, setTeams] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);

    const [teamName, setTeamName] = useState("");
    const [description, setDescription] = useState("");

    async function loadTeams() {
        setLoading(true);
        const res = await getAllTeams();



        setTeams(res.data);
        setLoading(false)


    }

    useEffect(() => {
        loadTeams();
    }, []);

    function openAddForm() {
        setEditing(null);
        setTeamName("");
        setDescription("");
        setShowForm(true);
    }

    function openEditForm(team) {
        setEditing(team.id);
        setTeamName(team.org_name);
        setDescription(team.description);
        setShowForm(true);
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (editing) {
            await updateTeam(editing, { org_name: teamName, description });
        } else {
            await addTeam({ org_name: teamName, description });
        }

        setShowForm(false);
        loadTeams();
    }

    async function handleDelete(id) {
        if (window.confirm("Are you sure?")) {
            await deleteTeam(id);
            loadTeams();
        }
    }

    return (

        <div className="teams-container">
            <div className="header-row">
                <h2>Teams</h2>
                <button className="add-btn" onClick={openAddForm}>Add Team</button>
            </div>
            {loading === true?(

                <Audio
                height="80"
                width="80"
                color="#4fa94d"
                ariaLabel="audio-loading"
                wrapperStyle={{}}
            wrapperClass="wrapper-class"
            visible={true}
        />

                )
            :(
                    <table className="team-table">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Team Name</th>
                            <th>Description</th>
                            <th>Action</th>
                        </tr>
                        </thead>

                        <tbody>
                        {teams.map((team) => (
                            <tr key={team.id}>
                                <td>{team.id}</td>
                                <td>{team.org_name}</td>
                                <td>{team.description}</td>
                                <td>
                                    <button className="edit-btn" onClick={() => openEditForm(team)}>Edit</button>
                                    <button className="del-btn" onClick={() => handleDelete(team.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )
            }


            {showForm && (
                <div className="team-form">
                <div className="form-box">
                    <h3>{editing ? "Edit Team" : "Add Team"}</h3>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Team Name"
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            required
                        />

                        <input
                            type="text"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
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
    );
}
export default Teams;
