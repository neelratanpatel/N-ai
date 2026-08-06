import "./DashboardPreview.css";

function DashboardPreview() {
  return (
    <section className="dashboard" id="dashboard">

      <p className="dashboard-tag">
        LIVE DASHBOARD
      </p>

      <h2 className="dashboard-title">
        Manage all AI agents from one place
      </h2>

      <div className="dashboard-card">

        <div className="stats">

          <div className="stat-box">
            <h3>12.5k</h3>
            <p>Users</p>
          </div>

          <div className="stat-box">
            <h3>₹2.4L</h3>
            <p>Revenue</p>
          </div>

          <div className="stat-box">
            <h3>+42%</h3>
            <p>Growth</p>
          </div>

        </div>

        <div className="graph"></div>

      </div>

    </section>
  );
}

export default DashboardPreview;