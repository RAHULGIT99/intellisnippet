import React, { useState } from 'react';
import api from '../services/api';
import './SnippetCard.css';

const SnippetCard = ({ snippet }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [query, setQuery] = useState('');
    const [aiResponse, setAiResponse] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [aiSummary, setAiSummary] = useState('');
    const [loadingSummary, setLoadingSummary] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);

    const handleQuery = async (prompt) => {
        setIsLoading(true);
        setAiResponse('');
        try {
            const res = await api.post('/api/ai/query', { code: snippet.code, prompt });
            setAiResponse(res.data.data.response);
        } catch (error) {
            setAiResponse('Error: Could not get a response from the AI.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCustomQuery = (e) => {
        e.preventDefault();
        if (query.trim()) {
            handleQuery(query);
        }
    };

    // Summary generation is handled on demand via the AI Workbench queries.

    const handleCopyCode = () => {
        navigator.clipboard.writeText(snippet.code);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
    };

    const formatAiResponse = (text) => {
        // Remove ** and make text bold using HTML
        return text.split(/(\*\*.*?\*\*)/).map((part, index) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={index}>{part.slice(2, -2)}</strong>;
            }
            return part;
        });
    };

    return (
        <div className="snippet-card">
            <div className="card-header" onClick={() => setIsExpanded(!isExpanded)}>
                <div className="header-content">
                    <div className="language-tag">{snippet.language}</div>
                    {snippet.notes ? (
                        <p className="info-text"><strong>Info:</strong> {snippet.notes}</p>
                    ) : (
                        <p className="summary-text">{snippet.summary}</p>
                    )}
                </div>
                <span className="expand-icon">{isExpanded ? '−' : '+'}</span>
            </div>
            {isExpanded && (
                <div className="card-body">
                    {(snippet.summary || aiSummary) && (
                        <div className="ai-summary-section">
                            <p className="ai-summary-text">
                                <strong>AI Summary:</strong> {aiSummary || snippet.summary}
                            </p>
                        </div>
                    )}
                    <div className="code-container">
                        <button 
                            className="copy-button" 
                            onClick={handleCopyCode}
                            title="Copy code"
                        >
                            {copySuccess ? '✓ Copied!' : 'Copy'}
                        </button>
                        <pre className="code-block">
                            <code>{snippet.code}</code>
                        </pre>
                    </div>
                    <div className="ai-interaction-panel">
                        <h4>AI Workbench</h4>
                        <div className="quick-actions">
                            <button className="btn" onClick={() => handleQuery('Explain this code in simple terms.')} disabled={isLoading}>
                                Explain Code
                            </button>
                            <button className="btn" onClick={() => handleQuery('Find potential bugs or improvements.')} disabled={isLoading}>
                                Find Bugs
                            </button>
                        </div>
                        <form onSubmit={handleCustomQuery} className="custom-query-form">
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Ask a custom question about this code..."
                            />
                            <button type="submit" className="btn" disabled={isLoading}>Ask AI</button>
                        </form>
                        {isLoading && <p className="loading-text">AI is thinking...</p>}
                        {aiResponse && (
                            <div className="ai-response">
                                <div className="response-text">
                                    {formatAiResponse(aiResponse)}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SnippetCard;
