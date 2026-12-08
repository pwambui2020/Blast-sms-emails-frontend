export default function Sidebar() {
  return (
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
  );
}
