import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
    return (
        <div className="about-page">
            <div className="about-content">
                <section className="about-section">
                    <h1>Why EventPilot?</h1>
                    <p>
                        Distributed teams rarely share the same clock. EventPilot keeps every stakeholder aligned by
                        translating schedules into the timezone that matters to them, capturing every update, and making
                        collaboration effortless.
                    </p>
                    <p>
                        We designed the workspace so operations leads, project managers, and client partners can move
                        quickly without sacrificing clarity.
                    </p>
                </section>

                <div className="feature-grid">
                    <div className="feature-item">
                        <h3><span className="feature-icon">�</span> Timezone aware</h3>
                        <p>View timelines as any profile and eliminate the guesswork of manual conversions.</p>
                    </div>
                    <div className="feature-item">
                        <h3><span className="feature-icon">🧠</span> Shared context</h3>
                        <p>Store agendas, decisions, and links alongside each event so nobody is left catching up.</p>
                    </div>
                    <div className="feature-item">
                        <h3><span className="feature-icon">�</span> Change intelligence</h3>
                        <p>Audit important edits with an event log that records what changed, when, and for whom.</p>
                    </div>
                    <div className="feature-item">
                        <h3><span className="feature-icon">🤝</span> Profile driven</h3>
                        <p>Model clients, teams, or leaders with their preferred timezone and switch perspectives instantly.</p>
                    </div>
                </div>

                <section className="about-section">
                    <h2>The stack that powers EventPilot</h2>
                    <p>
                        The platform is intentionally lightweight so you can deploy it in-house and adapt it to your
                        operating model.
                    </p>
                    <ul>
                        <li><strong>API:</strong> Node.js and Express deliver a clean REST interface.</li>
                        <li><strong>Database:</strong> MongoDB stores events, profiles, and change history.
                        </li>
                        <li><strong>Frontend:</strong> React with Zustand keeps the experience responsive and reliable.</li>
                    </ul>
                </section>

                <section className="about-section">
                    <p className="about-footer">
                        Built to make cross-timezone coordination feel calm, predictable, and transparent.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default AboutPage;
