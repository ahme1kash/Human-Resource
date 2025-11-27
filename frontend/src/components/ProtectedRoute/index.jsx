import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import clientApi from "../../utils/client";
import { Audio } from 'react-loader-spinner'

function ProtectedRoute({ children }) {
    const [loading, setLoading] = useState(true);
    const [allowed, setAllowed] = useState(null); // null = not checked yet

    useEffect(() => {
        let isMounted = true;

        async function check() {
            try {
                await clientApi.get("/auth/me");  // cookie auto-sent
                if (isMounted) setAllowed(true);
            } catch (err) {
                if (isMounted) setAllowed(false);
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        check();
        return () => (isMounted = false);
    }, []);

    // Don't render anything until we know the auth status
    if (loading || allowed === null) {
        return <div> <Audio
            height="80"
            width="80"
            color="#4fa94d"
            ariaLabel="audio-loading"
            wrapperStyle={{}}
            wrapperClass="wrapper-class"
            visible={true}
        /></div>;
    }

    // If not allowed, redirect to login page
    if (!allowed) {
        return <Navigate to="/" replace />;
    }

    // Authenticated → render protected children
    // setLoading(false)
    // setAllowed(true)
    return children;
}

export default ProtectedRoute;
