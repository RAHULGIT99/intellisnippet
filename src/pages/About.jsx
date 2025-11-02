import React from 'react';

function AboutPage() {
    return (
        <div style={{ 
            maxWidth: '800px', 
            margin: '0 auto', 
            padding: '2rem',
            lineHeight: '1.6',
            color: '#333'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ 
                    fontSize: '2.5rem', 
                    fontWeight: 'bold', 
                    color: '#1a1a1a',
                    marginBottom: '1rem'
                }}>
                    From Code Chaos to Clarity
                </h1>
            </div>

            <div style={{ marginBottom: '2.5rem' }}>
                <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                    Every developer has a personal collection of code snippets—those brilliant solutions from a blog post or that tricky function from an old project. But this collection often ends up scattered across text files and notes, becoming a 'code graveyard'. When you finally find what you're looking for, the original context is gone, leaving you to decipher your own cryptic code.
                </p>
                <p style={{ fontSize: '1.1rem', fontWeight: '500', color: '#2c3e50' }}>
                    IntelliSnippet transforms this chaos into an intelligent, living library. It's not just about storing code; it's about breathing life back into it.
                </p>
            </div>

            <div style={{ marginBottom: '2.5rem' }}>
                <h2 style={{ 
                    fontSize: '2rem', 
                    fontWeight: 'bold', 
                    color: '#1a1a1a',
                    marginBottom: '1rem'
                }}>
                    What is IntelliSnippet?
                </h2>
                <p style={{ fontSize: '1.1rem' }}>
                    IntelliSnippet is an AI-powered code snippet manager built for the modern developer. It's a smart workbench where you can securely store, analyze, and interact with your personal code library. By integrating the power of generative AI, it turns your static code snippets into dynamic, understandable, and improvable assets.
                </p>
            </div>

            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                gap: '1.5rem',
                marginBottom: '2.5rem'
            }}>
                <div style={{ 
                    padding: '1.5rem', 
                    backgroundColor: '#f8f9fa', 
                    borderRadius: '8px',
                    border: '1px solid #e9ecef'
                }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💡</div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                        Instant Understanding
                    </h3>
                    <p style={{ fontSize: '0.95rem', color: '#666' }}>
                        Get automatic summaries and ask the AI to explain complex code in simple terms.
                    </p>
                </div>

                <div style={{ 
                    padding: '1.5rem', 
                    backgroundColor: '#f8f9fa', 
                    borderRadius: '8px',
                    border: '1px solid #e9ecef'
                }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📂</div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                        Effortless Organization
                    </h3>
                    <p style={{ fontSize: '0.95rem', color: '#666' }}>
                        Your library is automatically tagged with the correct programming language, making everything searchable.
                    </p>
                </div>

                <div style={{ 
                    padding: '1.5rem', 
                    backgroundColor: '#f8f9fa', 
                    borderRadius: '8px',
                    border: '1px solid #e9ecef'
                }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔬</div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                        Improve & Refactor
                    </h3>
                    <p style={{ fontSize: '0.95rem', color: '#666' }}>
                        Proactively identify potential bugs and get suggestions for improving your code.
                    </p>
                </div>

                <div style={{ 
                    padding: '1.5rem', 
                    backgroundColor: '#f8f9fa', 
                    borderRadius: '8px',
                    border: '1px solid #e9ecef'
                }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🛡️</div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                        Secure Your Knowledge
                    </h3>
                    <p style={{ fontSize: '0.95rem', color: '#666' }}>
                        Keep your personal code solutions safe and accessible from anywhere, at any time.
                    </p>
                </div>
            </div>

            <div style={{ 
                textAlign: 'center', 
                padding: '2rem', 
                backgroundColor: '#f1f3f4', 
                borderRadius: '8px',
                border: '1px solid #e0e0e0'
            }}>
                <p style={{ 
                    fontSize: '1.1rem', 
                    fontStyle: 'italic',
                    color: '#2c3e50',
                    margin: '0'
                }}>
                    I hope IntelliSnippet becomes your trusted coding companion, turning your personal code snippets into a powerful, intelligent resource that grows with you. Happy coding!
                </p>
            </div>
        </div>
    );
}

export default AboutPage;
