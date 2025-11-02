import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function RegisterPage() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    function onUsernameChange(event) {
        setUsername(event.target.value);
    }

    function onEmailChange(event) {
        setEmail(event.target.value);
    }

    function onPasswordChange(event) {
        setPassword(event.target.value);
    }

    function onConfirmPasswordChange(event) {
        setConfirmPassword(event.target.value);
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setMessage('');

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        try {
            const response = await axios.post('https://intelli-backend-1.onrender.com/register', {
                username,
                email,
                // Password is NOT sent here anymore
            });

            if (response.status === 200) {
                setMessage(response.data.message);
                // Navigate to OTP verification page after a short delay
                setTimeout(() => {
                    navigate('/otp-verification', { state: { email: email, password: password } });
                }, 2000);
            }
        } catch (err) {
            if (err.response) {
                setError(err.response.data?.message || 'An error occurred during registration.');
            } else if (err.request) {
                setError('No response from server. Please try again later.');
            } else {
                setError('An unexpected error occurred.');
            }
        }
    }


    return (
        <div className="form-container" style={{ maxWidth: '500px', width: '90%' }}>
            <h2>Create your workspace account</h2>
            {error && <p className="form-error">{error}</p>}
            {message && (
                <div style={{
                    padding: '1rem',
                    margin: '1rem 0',
                    backgroundColor: '#d4edda',
                    color: '#155724',
                    border: '1px solid #c3e6cb',
                    borderRadius: '0.25rem',
                    textAlign: 'center',
                    fontWeight: 'bold'
                }}>
                    ✅ {message}
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Username</label>
                    <input type="text" value={username} onChange={onUsernameChange} required />
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input type="email" value={email} onChange={onEmailChange} required />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={onPasswordChange} required />
                </div>

                <div className="form-group">
                    <label>Confirm password</label>
                    <input type="password" value={confirmPassword} onChange={onConfirmPasswordChange} required />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', backgroundColor: 'black', borderColor: 'black' }}>
                    Sign up
                </button>
            </form>
        </div>
    );

}
export default RegisterPage;