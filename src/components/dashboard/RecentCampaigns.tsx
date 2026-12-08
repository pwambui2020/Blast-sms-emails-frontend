
export default function RecentCampaigns() {
  return (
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
        <p>
          Your campaigns will appear here once you create one.
        </p>

        <button className="primary-button">
          Create your first campaign
        </button>
      </div>
    </section>
  );
}
