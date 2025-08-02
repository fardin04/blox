import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function AuthLayout({ authentication = true }) {
    const navigate = useNavigate();
    const authStatus = useSelector((state) => state.auth.status);
    const [loader, setLoader] = useState(true);

    useEffect(() => {
        // ✅ Wait until authStatus is known (not null)
        if (authStatus === null) return;

        if (authentication && !authStatus) {
            navigate("/login");
        } else if (!authentication && authStatus) {
            navigate("/");
        }

        setLoader(false);
    }, [authStatus, navigate, authentication]);

    if (loader) {
        return (
            <div className="w-full h-screen flex justify-center items-center text-2xl text-red-500">
                Loading...
            </div>
        );
    }

    return <Outlet />;
}

export default AuthLayout;
