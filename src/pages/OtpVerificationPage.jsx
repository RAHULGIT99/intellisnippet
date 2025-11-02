import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const OtpVerificationPage = () => {
    const [otp, setOtp] = useState(new Array(6).fill(""));
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;
    const password = location.state?.password; // <-- Get password from state
    const inputsRef = useRef([]);

    useEffect(() => {
        if (!email || !password) { // <-- Check for password as well
            setError("Missing details. Please register again.");
            setTimeout(() => navigate('/register'), 3000);
        }
        inputsRef.current[0]?.focus();
    }, [email, password, navigate]);

    const handleChange = (element, index) => {
        if (isNaN(element.value)) return false;

        setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

        // Focus next input
        if (element.nextSibling) {
            element.nextSibling.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        // Move focus to previous input on backspace if current input is empty
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputsRef.current[index - 1].focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const enteredOtp = otp.join("");
        if (enteredOtp.length !== 6) {
            setError("Please enter a 6-digit OTP.");
            return;
        }

        try {
            const response = await axios.post('https://intelli-backend-1.onrender.com/verify-otp', {
                email,
                otp: enteredOtp,
                password, // <-- Send password for hashing
            });

            if (response.status === 201) {
                const { token } = response.data;
                localStorage.setItem('token', token);
                navigate('/snippets'); // Redirect to snippets page on success
            }
        } catch (err) {
            if (err.response && err.response.status === 400) {
                setError(err.response.data.message || "Invalid OTP");
            } else {
                setError("An error occurred. Please try again.");
            }
        }
    };

    if (!email || !password) { // <-- Update condition here
        return (
            <div className="form-container">
                <h2>Verification Error</h2>
                {error && <p className="form-error">{error}</p>}
                <p>Redirecting to registration...</p>
            </div>
        );
    }

    return (
        <div className="form-container">
            <h2>Verify your Email</h2>
            <p>A 6-digit OTP has been sent to {email}</p>
            {error && <p className="form-error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: '10px', margin: '20px 0' }}>
                    {otp.map((data, index) => {
                        return (
                            <input
                                className="otp-input"
                                type="text"
                                name="otp"
                                maxLength="1"
                                key={index}
                                value={data}
                                onChange={e => handleChange(e.target, index)}
                                onKeyDown={e => handleKeyDown(e, index)}
                                onFocus={e => e.target.select()}
                                ref={el => inputsRef.current[index] = el}
                                style={{ width: '40px', height: '40px', textAlign: 'center', fontSize: '1.2rem' }}
                            />
                        );
                    })}
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Verify & Register
                </button>
            </form>
        </div>
    );
};

export default OtpVerificationPage;
