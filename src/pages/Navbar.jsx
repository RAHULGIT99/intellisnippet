import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation(); // Hook to detect route changes
    const [token, setToken] = useState(localStorage.getItem('token'));

    // This effect will run when the component mounts and whenever the URL changes.
    // This is a simpler way to keep the navbar in sync with the auth state.
    useEffect(() => {
        setToken(localStorage.getItem('token'));
    }, [location]);


    const handleLogout = () => {
        localStorage.removeItem('token');
        setToken(null); // Immediately update state
        navigate('/login', { state: { message: 'Logged out successfully.' } });
    };

    const navLinkStyle = {
        textDecoration: 'none',
        color: '#000',
        fontSize: '1rem',
        padding: '8px 16px',
        transition: 'color 0.2s ease'
    };

    const buttonStyle = {
        backgroundColor: '#000',
        color: '#fff',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '4px',
        cursor: 'pointer',
        textDecoration: 'none',
        fontSize: '1rem',
        display: 'inline-block'
    };

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 2rem',
            background: '#f8f9fa',
            borderBottom: '1px solid #dee2e6'
        }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#000', fontSize: '1.5rem', fontWeight: 'bold' }}>
                Intellisnippet
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {token ? (
                    <>
                        <Link to="/snippets" style={navLinkStyle}>Snippets</Link>
                        <Link to="/about" style={navLinkStyle}>About</Link>
                        <Link to="/contact" style={navLinkStyle}>Contact</Link>
                        <button onClick={handleLogout} style={buttonStyle}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/about" style={navLinkStyle}>About</Link>
                        <Link to="/contact" style={navLinkStyle}>Contact</Link>
                        <Link to="/login" style={buttonStyle}>Login</Link>
                        <Link to="/register" style={buttonStyle}>Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;