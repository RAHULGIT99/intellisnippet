import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
    return (
        <div className="hero-container">
            <h1 className="hero-title">Event Manager</h1>
            <p className="hero-subtitle">Your AI-Powered Code Analysis Workbench.</p>
            <p className="hero-text">
                Save, analyze, and understand your code snippets like never before.
                Let AI explain, refactor, and enhance your personal code library.
            </p>
            <Link to="/snippets" className="btn btn-primary hero-btn">
                Go to Snippets
            </Link>
        </div>
    );
};

export default HomePage;
