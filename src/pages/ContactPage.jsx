import React from 'react';
import './ContactPage.css';

const ContactPage = () => {
    return (
        <div className="contact-page">
            <div className="contact-content">
                <h1>Let’s coordinate</h1>
                <p>
                    Share feedback, request a walkthrough, or explore how EventPilot can plug into your existing
                    scheduling stack. I read every message.
                </p>
                <div className="contact-card">
                    <h3>Email</h3>
                    <a href="mailto:rahulvalavoju123@gmail.com" className="contact-email">
                        rahulvalavoju123@gmail.com
                    </a>
                    <p className="contact-footnote">
                        Expect a reply within one business day. Include your time zone so we can set up a call quickly.
                    </p>
                </div>
                <p className="contact-text">
                    Prefer async collaboration? Send over context, upcoming timelines, or integrations you rely on and I
                    will tailor the roadmap conversation to your needs.
                </p>
            </div>
        </div>
    );
};

export default ContactPage;
