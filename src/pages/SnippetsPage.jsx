import React, { useState, useEffect, useMemo } from 'react';
import './SnippetsPage.css';

// Markdown Renderer (Unchanged)
const MarkdownRenderer = ({ content }) => {
  const formattedContent = content
    .replace(/### (.*)/g, '<h4>$1</h4>') 
    .replace(/\* (.*)/g, '<li>$1</li>') 
    .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>'); 

  return (
    <div 
      className="markdown-content" 
      dangerouslySetInnerHTML={{ __html: formattedContent }} 
    />
  );
};

const SnippetsPage = () => {
  // --- State ---
  const [snippets, setSnippets] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isSaving, setIsSaving] = useState(false); 
  const [expandedSnippetId, setExpandedSnippetId] = useState(null); 
  
  // --- ⭐ NEW: State for delete confirmation ---
  const [confirmDeleteId, setConfirmDeleteId] = useState(null); 

  const [analysisResult, setAnalysisResult] = useState({
    snippetId: null,
    content: '',
    isLoading: false,
  });
  
  const [customInput, setCustomInput] = useState('');
  const token = localStorage.getItem('token'); 

  // --- Effects ---
  useEffect(() => {
    const fetchSnippets = async () => {
      if (!token) {
        console.error("No token found. User must be logged in.");
        return;
      }
      try {
        const res = await fetch("https://intelli-backend-1.onrender.com/api/snippets", {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (!res.ok) {
          throw new Error("Failed to fetch snippets");
        }
        const data = await res.json();
        setSnippets(data);
      } catch (err) {
        console.error(err.message);
      }
    };
    fetchSnippets();
  }, [token]);

  // --- Handlers ---
  const toggleForm = () => setShowForm(!showForm);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;

    setIsSaving(true);
    try {
      const res = await fetch("https://intelli-backend-1.onrender.com/api/snippets", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ code, title }),
      });

      if (!res.ok) throw new Error("Failed to save snippet");
      
      const newSnippet = await res.json();
      setSnippets([newSnippet, ...snippets]); 
      setTitle('');
      setCode('');
      setShowForm(false);
    } catch (err) {
      console.error(err.message);
      alert("Error saving snippet. See console for details.");
    } finally {
      setIsSaving(false);
    }
  };

  // --- ⭐ CHANGE: Toggle and reset delete confirmation ---
  const handleToggleExpand = (snippetId) => {
    setConfirmDeleteId(null); // Reset delete confirm on any expand/collapse
    if (expandedSnippetId === snippetId) {
      setExpandedSnippetId(null); 
      setAnalysisResult({ snippetId: null, content: '', isLoading: false }); 
    } else {
      setExpandedSnippetId(snippetId); 
      setAnalysisResult({ snippetId: null, content: '', isLoading: false }); 
      setCustomInput(''); 
    }
  };

  const handleCopy = (codeToCopy) => {
    navigator.clipboard.writeText(codeToCopy);
  };

  // --- ⭐ CHANGE: 2-Click Delete Confirmation ---
  const handleDelete = async (snippetId) => {
    // If this is NOT the snippet we are confirming, just set it for confirmation.
    if (confirmDeleteId !== snippetId) {
      setConfirmDeleteId(snippetId);
      return; // Stop here
    }

    // If it IS the one we're-confirming (2nd click), proceed with deletion.
    try {
      const res = await fetch(`https://intelli-backend-1.onrender.com/api/snippets/${snippetId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to delete snippet");
      }
      
      // Update state to remove snippet from UI
      setSnippets(snippets.filter(snippet => snippet._id !== snippetId));
      setConfirmDeleteId(null); // Reset confirmation state

    } catch (err) {
      console.error(err.message);
      alert("Error deleting snippet. See console for details.");
      setConfirmDeleteId(null); // Reset on error too
    }
  };

  const handleAiAction = async (snippet, action) => {
    // ... (This function is unchanged) ...
    setAnalysisResult({ snippetId: snippet._id, content: '', isLoading: true });
    try {
      const res = await fetch("https://intelli-backend-1.onrender.com/api/snippets/analyze", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ 
          code: snippet.code, 
          action,
          customInput: action === 'custom' ? customInput : undefined
        }),
      });
      if (!res.ok) throw new Error("AI analysis failed");
      const data = await res.json();
      setAnalysisResult({ snippetId: snippet._id, content: data.response, isLoading: false });
    } catch (err) {
      console.error(err.message);
      setAnalysisResult({ snippetId: snippet._id, content: 'Error: Could not get AI response.', isLoading: false });
    }
  };
  
  // --- Dynamic Filtering (Unchanged) ---
  const filteredSnippets = useMemo(() => {
    const query = searchQuery.toLowerCase();
    if (!query) return snippets;
    return snippets.filter(s => 
      (s.title && s.title.toLowerCase().includes(query)) ||
      (s.aiSummary && s.aiSummary.toLowerCase().includes(query)) ||
      (s.language && s.language.toLowerCase().includes(query))
    );
  }, [snippets, searchQuery]);


  // --- Render ---
  return (
    <div className="snippets-container">
      <div className="top-bar">
        {/* ... (search input and add button are unchanged) ... */}
        <input
          type="text"
          placeholder="🔍 Search by language, title, or summary..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="add-btn" onClick={toggleForm}>
          {showForm ? '✖ Cancel' : '➕ Create Snippet'}
        </button>
      </div>

      {showForm && (
        // ... (form is unchanged) ...
        <form className="snippet-form" onSubmit={handleSave}>
          <input
            type="text"
            placeholder="Title / Notes (Optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="snippet-title-input"
          />
          <textarea
            placeholder="Paste your code here..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="snippet-code-input"
            rows="10"
          />
          <button type="submit" className="save-btn" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Code'}
          </button>
        </form>
      )}

      <div className="snippets-list">
        {filteredSnippets.length === 0 ? (
          <p className="empty-msg">
            {searchQuery ? 'No snippets match your search.' : 'No snippets yet. Create one!'}
          </p>
        ) : (
          filteredSnippets.map((snippet) => (
            <div key={snippet._id} className="snippet-card">
              {/* --- ⭐ CHANGE: Delete button JSX updated --- */}
              <div className="snippet-header">
                <div 
                  className="snippet-header-clickable" 
                  onClick={() => handleToggleExpand(snippet._id)}
                >
                  <span className="lang-tag">{snippet.language}</span>
                  <h3 className="snippet-title">
                    {snippet.title || snippet.aiSummary}
                  </h3>
                  <span className="expand-icon">
                    {expandedSnippetId === snippet._id ? '🔼' : '🔽'}
                  </span>
                </div>
                <button 
                  className={`delete-btn ${confirmDeleteId === snippet._id ? 'confirm' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent card from expanding
                    handleDelete(snippet._id);
                  }}
                >
                  {/* Show "Confirm?" on first click, "🗑️" otherwise */}
                  {confirmDeleteId === snippet._id ? 'Confirm?' : '🗑️'}
                </button>
              </div>

              {/* --- Expanded View (Unchanged) --- */}
              {expandedSnippetId === snippet._id && (
                <div className="snippet-expanded">
                  <div className="code-header">
                    <strong>Full Code</strong>
                    <button 
                      onClick={() => handleCopy(snippet.code)}
                      className="copy-btn"
                    >
                      Copy
                    </button>
                  </div>
                  <pre className="code-block">
                    <code>{snippet.code}</code>
                  </pre>
                  
                  {snippet.title && (
                    <div className="ai-summary">
                      <strong>AI Summary:</strong>
                      <p>{snippet.aiSummary}</p>
                    </div>
                  )}

                  <div className="ai-actions">
                    {/* ... (AI action buttons and inputs are unchanged) ... */}
                    <strong>AI Actions:</strong>
                    <div className="action-buttons">
                      <button onClick={() => handleAiAction(snippet, 'findBugs')}>Find Bugs</button>
                      <button onClick={() => handleAiAction(snippet, 'explainCode')}>Explain Code</button>
                    </div>
                    <div className="custom-action">
                      <input 
                        type="text"
                        placeholder="Custom prompt..."
                        value={customInput}
                        onChange={(e) => setCustomInput(e.target.value)}
                      />
                      <button onClick={() => handleAiAction(snippet, 'custom')}>Submit</button>
                    </div>
                  </div>

                  {analysisResult.isLoading && analysisResult.snippetId === snippet._id && (
                    // ... (loading spinner unchanged) ...
                    <div className="ai-result loading">
                      <div className="spinner"></div>
                      Thinking...
                    </div>
                  )}

                  {analysisResult.content && analysisResult.snippetId === snippet._id && (
                    // ... (AI result display unchanged) ...
                    <div className="ai-result">
                      <strong>AI Response:</strong>
                      <MarkdownRenderer content={analysisResult.content} />
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SnippetsPage;