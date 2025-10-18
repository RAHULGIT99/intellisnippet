// src/components/ProtectedRoute.js
import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthContext from '../context/AuthContext'; // Make sure the path is correct

const ProtectedRoute = () => {
    const { user } = useContext(AuthContext);

    // If there is no user object, redirect them to the /login page
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Otherwise, show the child page (e.g., /snippets)
    return <Outlet />;
};

export default ProtectedRoute;