import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './CreateSnippetForm.css';

const CreateSnippetForm = ({ onSnippetCreated }) => {
    const [code, setCode] = useState('');
    const [notes, setNotes] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [dotCount, setDotCount] = useState(0);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await api.post('/api/snippets', { code, notes });
            onSnippetCreated(res.data.data);
            setCode('');
            setNotes('');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create snippet');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let timer;
        if (loading) {
            // cycle dotCount 0..2 to display 1..3 dots
            timer = setInterval(() => setDotCount(c => (c + 1) % 3), 500);
        } else {
            setDotCount(0);
        }
        return () => clearInterval(timer);
    }, [loading]);

    return (
        <div className="create-form-container">
            <h3>Create New Snippet</h3>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Code</label>
                    <textarea 
                        rows="10" 
                        value={code} 
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Paste your code here..."
                        required 
                    />
                </div>
                <div className="form-group">
                    <label>Notes (Optional)</label>
                    <input 
                        type="text" 
                        value={notes} 
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g., Used for the user authentication bug"
                    />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? `Saving${'.'.repeat(dotCount + 1)}` : 'Save Snippet'}
                </button>
            </form>
        </div>
    );
};

export default CreateSnippetForm;
