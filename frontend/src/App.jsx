import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Teams from "./pages/Teams";
import TeamAssignment from "./pages/TeamAssignments";

import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

const router = createBrowserRouter([
    // Public route
    {
        path: "/",
        element: <Auth />,
    },

    // Protected routes + Layout wrapper
    {
        element: (
            <ProtectedRoute>
                <Layout />
            </ProtectedRoute>
        ),
        children: [
            { path: "dashboard", element: <Dashboard /> },
            { path: "employees", element: <Employees /> },
            { path: "teams", element: <Teams /> },
            { path: "assignments", element: <TeamAssignment /> },
        ],
    },
]);

export default function App() {
    return <RouterProvider router={router} />;
}
