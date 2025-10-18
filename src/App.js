import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { useTheme } from './context/ThemeContext';
import Dashboard from './pages/Dashboard';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import './App.css';

const App = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <Router>
            <div className="app-shell">
                <header className="global-header">
                    <div className="brand">
                        <span className="brand-title">EventPilot</span>
                        <span className="brand-subtitle">A focused workspace for coordinated event planning.</span>
                    </div>
                    <nav className="nav-links">
                        <NavLink to="/" end>Dashboard</NavLink>
                        <NavLink to="/about">About</NavLink>
                        <NavLink to="/contact">Contact</NavLink>
                        <NavLink to="/login">Login</NavLink>
                        <NavLink to="/register">Register</NavLink>
                    </nav>
                    <button
                        type="button"
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label="Toggle light or dark mode"
                    >
                        {theme === 'dark' ? '🌙' : '☀️'}
                    </button>
                </header>

                <main className="app-main">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
};

export default App;