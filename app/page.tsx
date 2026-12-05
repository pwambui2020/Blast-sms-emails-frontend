
export default function Home() {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">B</span>
          <span>Blast Hub</span>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          <a href="/" className="nav-link active">Dashboard</a>
          <a href="/campaigns" className="nav-link">Campaigns</a>
          <a href="/contacts" className="nav-link">Contacts</a>
          <a href="/credits" className="nav-link">Credits</a>
        </nav>

        <p className="nav-heading settings-heading">ACCOUNT</p>

        <nav>
          <a href="/settings" className="nav-link">Settings</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="user-avatar">s</div>
          <div>
            <strong>My Account</strong>
            <small>Customer account</small>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">

        <header className="topbar">
          <span>Dashboard</span>
          <div className="topbar-profile">
            <div className="user-avatar">U</div>
            <span>My Account</span>
          </div>
        </header>

        <section className="dashboard-content">

          <div className="welcome-section">
            <div>
              <h1>Welcome to Blast Hub</h1>
              <p>Manage your SMS and email campaigns from one place.</p>
            </div>

            <button className="primary-button">
              + Create Campaign
            </button>
          </div>

          {/* Statistics */}
          <div className="stats-grid">

            <div className="stat-card">
              <p>SMS Credits</p>
              <h2>100</h2>
              <small>Available balance</small>
            </div>

            <div className="stat-card">
              <p>Email Credits</p>
              <h2>100</h2>
              <small>Available balance</small>
            </div>

            <div className="stat-card">
              <p>Total Campaigns</p>
              <h2>0</h2>
              <small>All campaigns</small>
            </div>

            <div className="stat-card">
              <p>Messages Sent</p>
              <h2>0</h2>
              <small>Total messages sent</small>
            </div>

          </div>

          {/* Recent campaigns */}
          <section className="recent-section">
            <div className="section-heading">
              <div>
                <h2>Recent Campaigns</h2>
                <p>Keep track of your latest campaigns.</p>
              </div>
              <a href="/campaigns">View all</a>
            </div>

            <div className="empty-state">
              <h3>No campaigns yet</h3>
              <p>Your campaigns will appear here once you create one.</p>
              <button className="primary-button">
                Create your first campaign
              </button>
            </div>
          </section>

        </section>
      </main>
    </div>
  );
}
