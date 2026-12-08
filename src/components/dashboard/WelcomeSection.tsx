import React from 'react'

export default function WelcomeSection() {
    return (
        <div className="welcome-section">
            <div>
                <h1>Welcome to Blast Hub</h1>
                <p>Manage your SMS and email campaigns from one place.</p>
            </div>

            <button className="primary-button">
                + Create Campaign
            </button>
        </div>
    )
}
