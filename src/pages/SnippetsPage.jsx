import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import api from '../services/api';
import SnippetCard from '../components/SnippetCard';
import CreateSnippetForm from '../components/CreateSnippetForm';
import './SnippetsPage.css';

const SnippetsPage = () => {
    const [snippets, setSnippets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
        } else {
            fetchSnippets();
        }
    }, [user, navigate]);

    const fetchSnippets = async () => {
        try {
            setLoading(true);
            const res = await api.get('/api/snippets');
            setSnippets(res.data.data);
        } catch (error) {
            console.error('Failed to fetch snippets', error);
        } finally {
            setLoading(false);
        }
    };
    
    const handleSnippetCreated = (newSnippet) => {
        setSnippets([newSnippet, ...snippets]);
        setShowForm(false);
    }

    return (
        <div className="snippets-page">
            <div className="snippets-header">
                <h2>My Snippets</h2>
                <button className="btn" onClick={() => setShowForm(!showForm)}>
                    {showForm ? 'Cancel' : '+ Create New Snippet'}
                </button>
            </div>

            {showForm && <CreateSnippetForm onSnippetCreated={handleSnippetCreated} />}

            <div className="snippets-list">
                {loading ? (
                    <p>Loading snippets...</p>
                ) : snippets.length > 0 ? (
                    snippets.map(snippet => (
                        <SnippetCard key={snippet._id} snippet={snippet} />
                    ))
                ) : (
                    <p className="no-snippets">You haven't created any snippets yet. Click the button above to get started!</p>
                )}
            </div>
        </div>
    );
};

export default SnippetsPage;
