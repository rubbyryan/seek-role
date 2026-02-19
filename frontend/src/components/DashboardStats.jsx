function DashboardStats({ stats }) {
  return (
    <div style={{ display: "flex", gap: 20 }}>
      <div>Total Users: {stats.users}</div>
      <div>Total Jobs: {stats.jobs}</div>
      <div>Total Applications: {stats.apps}</div>
      <div>Conversion: {stats.conversion}%</div>
    </div>
  );
}

export default DashboardStats;
