import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

function LoginPage() {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [infoMessage, setInfoMessage] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // Display message from protected route redirection
        if (location.state?.message) {
            setInfoMessage(location.state.message);
        }
    }, [location]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setInfoMessage('');

        try {
            const response = await axios.post('https://intelli-backend-1.onrender.com/login', {
                identifier,
                password,
            });

            if (response.status === 200 && response.data.token) {
                localStorage.setItem('token', response.data.token);
                // The Navbar will now update automatically on navigation
                navigate('/snippets');
            }
        } catch (err) {
            if (err.response) {
                setError(err.response.data?.message || 'Login failed. Please try again.');
            } else {
                setError('No response from server. Please try again later.');
            }
        }
    };

    return (
        <div className="form-container">
            <h2>Login to your account</h2>
            {error && <p className="form-error">{error}</p>}
            {infoMessage && <p className="form-info">{infoMessage}</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email or Username</label>
                    <input
                        type="text"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', backgroundColor: 'black', borderColor: 'black' }}>
                    Sign in
                </button>
            </form>
        </div>
    );
}

export default LoginPage;