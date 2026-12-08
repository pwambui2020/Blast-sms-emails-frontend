
export default function StatsGrid() {
  return (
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
  );
}
