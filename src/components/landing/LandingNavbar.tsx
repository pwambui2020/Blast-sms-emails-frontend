import Link from 'next/link'
import React from 'react'

export const LandingNavbar = () => {
    return (
        <header className="landing-navbar">
            <Link href="/" className="landing-brand">
                <span className="brand-icon">B</span>
                <span>Blast Hub</span>
            </Link>

            <nav className="landing-nav-links">
                <Link href="#features">Features</Link>
                <Link href="#how-it-works">How it works</Link>
                <Link href="#about">About</Link>
            </nav>

            <div className="landing-nav-actions">
                <Link href="/login" className="login-link">
                    Login
                </Link>

                <Link href="/register" className="signup-button">
                    Get Started
                </Link>
            </div>

        </header>
    )
}
