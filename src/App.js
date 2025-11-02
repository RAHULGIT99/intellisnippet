import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SnippetsPage from './pages/SnippetsPage';
import CoverPage from './pages/CoverPage';
import OtpVerificationPage from './pages/OtpVerificationPage';
import Navbar from './pages/Navbar';
import Contact from './pages/Contact';  
import About from './pages/About';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  const isAuthenticated = !!token;
  // The LoginPage will need to be updated to display this message from location state.
  return isAuthenticated ? children : <Navigate to="/login" state={{ message: "Please login to view snippets." }} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<CoverPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/otp-verification" element={<OtpVerificationPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/snippets"
          element={
            <ProtectedRoute>
              <SnippetsPage />
            </ProtectedRoute>
          }
        />
        {/* fallback to main cover page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
