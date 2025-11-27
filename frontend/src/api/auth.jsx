import clientApi from "../utils/client";

async function registerUser(data) {
    const res = await clientApi.post("/auth/register", data);
    return res.data;
}

async function loginUser(data) {
    const res = await clientApi.post("/auth/login", data);
    return res.data;
}

async function logoutUser() {
    const res = await clientApi.post("/auth/logout");
    return res.data;
}

async function getCurrentUser() {
    const res = await clientApi.get("/auth/me");   // <-- FIXED
    return res.data;
}

export { registerUser, loginUser, logoutUser, getCurrentUser };
