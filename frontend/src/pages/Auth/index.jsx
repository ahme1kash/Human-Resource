import React, { useState } from "react";
import "./index.css";
import clientApi from "../../utils/client";
import { registerUser, loginUser } from "../../api/auth";
import { useNavigate } from "react-router-dom";

function Auth() {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(false);

    const [orgName, setOrgName] = useState("");
    const [adminName, setAdminName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            if (isLogin) {
                // LOGIN
                await loginUser({ email, password });
                console.log("--->",email, password)
                // Ensure cookie is stored BEFORE navigating
                await clientApi.get("/auth/me");
                navigate("/dashboard");    // <--- redirect right here
            } else {
                // SIGNUP
                await registerUser({
                    org_name: orgName,
                    admin_name: adminName,
                    email,
                    password,
                });
                alert("Registered successfully. Now login.");
            }
        } catch (err) {
            alert(err.response?.data?.message || "Something went wrong");
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h2>{isLogin ? "Login" : "Sign Up"}</h2>

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <>
                            <input
                                type="text"
                                placeholder="Organisation Name"
                                value={orgName}
                                onChange={(e) => setOrgName(e.target.value)}
                                required
                            />

                            <input
                                type="text"
                                placeholder="Admin Name"
                                value={adminName}
                                onChange={(e) => setAdminName(e.target.value)}
                                required
                            />
                        </>
                    )}

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password (min 10 chars)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" className="auth-btn">
                        {isLogin ? "Login" : "Register"}
                    </button>
                </form>

                <p className="switch-text">
                    {isLogin ? "Don’t have an account?" : "Already have an account?"}
                    <span
                        className="switch-link"
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? " Sign Up" : " Login"}
                    </span>
                </p>
            </div>
        </div>
    );
}

export default Auth;
