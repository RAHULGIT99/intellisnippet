import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CoverPage = () => {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate('/snippets');
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '80vh',
            textAlign: 'center',
            padding: '2rem'
        }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to Code Snippets</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px' }}>
                Your personal space to store, manage, and share your favorite code snippets securely and efficiently.
            </p>
            <button 
                onClick={handleGetStarted} 
                className="btn btn-primary" 
                style={{ backgroundColor: 'black', borderColor: 'black' }}
            >
                Go to Snippets
            </button>
        </div>
    );
};

export default CoverPage;
