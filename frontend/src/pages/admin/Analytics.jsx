import {
  LineChart, Line, XAxis, YAxis,
  Tooltip, CartesianGrid, ResponsiveContainer
} from "recharts";
import GlassCard from "../../components/GlassCard";

const data = [
  { name: "Jan", users: 200 },
  { name: "Feb", users: 350 },
  { name: "Mar", users: 500 },
  { name: "Apr", users: 800 },
];

function Analytics() {
  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">Analytics</h1>

      <GlassCard>
        <h2 className="mb-4">User Growth</h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="users" stroke="#2563EB" />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  );
}

export default Analytics;
