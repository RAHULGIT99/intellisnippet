import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import AuthContext from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';


const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">Intellisnippet</Link>
                <ul className="navbar-links">
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                    {user ? (
                        <>
                            <li><Link to="/snippets">My Snippets</Link></li>
                            <li><button onClick={onLogout} className="btn btn-primary">Logout</button></li>
                        </>
                    ) : (
                        <>
                            <li><Link to="/login" className="btn btn-primary">Login</Link></li>
                            <li><Link to="/register" className="btn btn-primary">Register</Link></li>
                        </>
                    )}
                    {/* Theme toggle icon at the end */}
                    <li className="theme-toggle-btn" style={{marginLeft: '2rem'}}>
                        <button
                            aria-label="Toggle dark/light mode"
                            onClick={toggleTheme}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '1.6rem',
                                color: 'inherit',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: 0
                            }}
                        >
                            {theme === 'dark' ? '🌙' : '☀️'}
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;