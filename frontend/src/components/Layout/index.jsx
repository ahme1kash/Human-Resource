// import React from "react";
// import Navbar from "../Navbar";
//
// function Layout({ children }) {
//     return (
//         <div className="layout-container">
//             <Navbar />
//             <div className="page-content">{children}</div>
//         </div>
//     );
// }
//
// export default Layout;



import React from "react";
import Navbar from "../Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <div className="layout-container">
            <Navbar />
            <div className="page-content">
                <Outlet />
            </div>
        </div>
    );
}
