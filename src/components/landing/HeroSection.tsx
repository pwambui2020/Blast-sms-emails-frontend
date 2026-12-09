
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="hero-section">

      <div className="hero-content">

        <span className="hero-label">
          SIMPLE. SMART. EFFECTIVE.
        </span>

        <h1>
          Reach more people.
          <span> Send smarter.</span>
        </h1>

        <p>
          Manage your bulk SMS and email campaigns from one
          simple platform. Connect with your audience, send
          messages at scale, and manage everything in one place.
        </p>

        <div className="hero-actions">
          <Link href="/register" className="signup-button">
            Get Started
          </Link>

          <Link href="#features" className="hero-secondary-button">
            Explore Features
          </Link>
        </div>

        <div className="hero-note">
          One platform for all your messaging campaigns.
        </div>

      </div>

      <div className="hero-visual">
        <div className="hero-dashboard-card">

          <div className="preview-header">
            <div>
              <span className="preview-dot"></span>
              <span className="preview-dot"></span>
              <span className="preview-dot"></span>
            </div>
            <span>Blast Hub Dashboard</span>
          </div>

          <div className="preview-body">

            <h3>Campaign Overview</h3>

            <div className="preview-stats">
              <div>
                <small>SMS Credits</small>
                <strong>1,250</strong>
              </div>

              <div>
                <small>Email Credits</small>
                <strong>5,000</strong>
              </div>
            </div>

            <div className="preview-campaign">
              <div>
                <strong>Welcome Campaign</strong>
                <small>SMS Campaign</small>
              </div>
              <span>Completed</span>
            </div>

            <div className="preview-campaign">
              <div>
                <strong>Monthly Newsletter</strong>
                <small>Email Campaign</small>
              </div>
              <span>Sent</span>
            </div>

            <div className="preview-progress">
              <div className="progress-heading">
                <span>Campaign delivery</span>
                <strong>85%</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill"></div>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
