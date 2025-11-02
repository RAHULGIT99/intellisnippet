import React from 'react';

function ContactPage() {
    return (
        <div style={{ 
            maxWidth: '600px', 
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
                    Contact
                </h1>
                <p style={{ 
                    fontSize: '1.2rem', 
                    color: '#666',
                    marginBottom: '0'
                }}>
                    Have questions or feedback? Feel free to reach out!
                </p>
            </div>

            <div style={{ 
                backgroundColor: '#f8f9fa', 
                padding: '2rem', 
                borderRadius: '12px',
                border: '1px solid #e9ecef',
                textAlign: 'center',
                marginBottom: '2rem'
            }}>
                <h2 style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: 'bold', 
                    color: '#1a1a1a',
                    marginBottom: '1rem'
                }}>
                    Email
                </h2>
                <a 
                    href="mailto:rahulvalavoju123@gmail.com" 
                    style={{ 
                        fontSize: '1.25rem', 
                        color: '#007bff', 
                        textDecoration: 'none',
                        fontWeight: '500',
                        padding: '0.5rem',
                        borderRadius: '4px',
                        transition: 'background-color 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#f0f0f0'}
                    onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                >
                    rahulvalavoju123@gmail.com
                </a>
            </div>

            <div style={{ 
                textAlign: 'center',
                padding: '1.5rem',
                backgroundColor: '#fff',
                borderRadius: '8px',
                border: '1px solid #e0e0e0'
            }}>
                <p style={{ 
                    fontSize: '1rem', 
                    color: '#666',
                    margin: '0',
                    lineHeight: '1.5'
                }}>
                    I'm always open to inquiries, suggestions, and collaboration opportunities. Whether you have feedback about IntelliSnippet or just want to connect, don't hesitate to send me an email!
                </p>
            </div>
        </div>
    );
}

export default ContactPage;
