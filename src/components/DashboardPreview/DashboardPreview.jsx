import "./DashboardPreview.css";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function DashboardPreview({ colors }) {
  const data = [
  { name: "Mon", users: 420 },
  { name: "Tue", users: 680 },
  { name: "Wed", users: 540 },
  { name: "Thu", users: 980 },
  { name: "Fri", users: 1250 },
  { name: "Sat", users: 1700 },
  { name: "Sun", users: 2100 },
];

  return (
    <section className="dashboard" id="dashboard">
      <p className="dashboard-tag">LIVE DASHBOARD</p>

      <h2 className="dashboard-title">Manage all AI agents from one place</h2>

      <div
        className="dashboard-card"
        style={{
          background: colors.card,
          border: `1px solid ${colors.border}`,
        }}
      >
        <div className="stats">
          <div
            className="stat-box"
            style={{
              background: colors.surface,
            }}
          >
            <h3>12.5k</h3>
            <p>Users</p>
          </div>

          <div
            className="stat-box"
            style={{
              background: colors.surface,
            }}
          >
            <h3>₹2.4L</h3>
            <p>Revenue</p>
          </div>

          <div
            className="stat-box"
            style={{
              background: colors.surface,
            }}
          >
            <h3>+42%</h3>
            <p>Growth</p>
          </div>
        </div>

        <div
          className="graph"
          style={{
            background: colors.surface,
            border: `1px solid ${colors.border}`,
          }}
        >
          <div className="graph-header">
            <div>
              <h3>Weekly Growth</h3>
              <span>+42% this week</span>
            </div>

            <div className="live-badge">● Live</div>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor={colors.primary}
                    stopOpacity={0.8}
                  />

                  <stop
                    offset="95%"
                    stopColor={colors.secondary}
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid stroke={colors.border} strokeDasharray="5 5" />

              <XAxis dataKey="name" stroke={colors.secondaryText} />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="users"
                stroke={colors.primary}
                strokeWidth={4}
                fill="url(#colorUsers)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}

export default DashboardPreview;
