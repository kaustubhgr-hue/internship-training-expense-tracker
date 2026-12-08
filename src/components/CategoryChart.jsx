import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatMoney } from "../utils";

export default function CategoryChart({ transactions }) {
  // add up expenses per category
  const totals = {};
  for (const t of transactions) {
    if (t.type !== "expense") continue;
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  }

  const data = Object.entries(totals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);

  if (data.length === 0) {
    return <p className="empty">No expenses to chart yet.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={data.length * 44 + 30}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="category"
          width={100}
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#3a3a3a", fontFamily: "Courier Prime", fontSize: 14 }}
        />
        <Tooltip
          cursor={{ fill: "rgba(192, 57, 43, .08)" }}
          formatter={(value) => [formatMoney(value), "Spent"]}
          contentStyle={{ fontFamily: "Courier Prime", border: "1px solid #1d1d1d", borderRadius: 0 }}
        />
        <Bar dataKey="amount" fill="#c0392b" barSize={18} radius={[0, 3, 3, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
