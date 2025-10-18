import React, { createContext, useState, useEffect, useMemo } from 'react'; // 1. Import useMemo
import { jwtDecode } from 'jwt-decode';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // const [user, setUser] = useState(null); // 2. REMOVE this line
    const [token, setToken] = useState(localStorage.getItem('token'));

    // 3. DERIVE the user directly from the token with useMemo
    const user = useMemo(() => {
        if (token) {
            try {
                return jwtDecode(token);
            } catch (error) {
                console.error("Failed to decode token:", error);
                return null;
            }
        }
        return null;
    }, [token]);

    // 4. This useEffect is now ONLY for the side-effect of setting API headers
    useEffect(() => {
        if (token) {
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            delete api.defaults.headers.common['Authorization'];
        }
    }, [token]);

    const login = (newToken) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;