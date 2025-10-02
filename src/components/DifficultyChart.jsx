import { useMemo } from "react";
import { ResponsiveContainer, PieChart, Pie, Tooltip, Legend, Cell } from "recharts";

export default function DifficultyChart({ data, filter, questions }) {
  const filteredData = useMemo(() => {
    if (!filter) return data;
    const counts = { easy: 0, medium: 0, hard: 0, unknown: 0 };
    for (const q of questions) {
      if (q.category !== filter) continue;
      const d = (q.difficulty || "unknown").toLowerCase();
      if (d in counts) counts[d] += 1;
      else counts.unknown += 1;
    }
    return Object.entries(counts)
      .filter(([, v]) => v > 0)
      .map(([name, count]) => ({ name, count }));
  }, [data, filter, questions]);

  const palette = [
    "var(--accent)",                                 
    "color-mix(in srgb, var(--accent) 70%, var(--card))",
    "color-mix(in srgb, var(--accent) 40%, var(--card))",    
    "color-mix(in srgb, var(--accent) 20%, var(--card))"     
  ];

  return (
    <div className="card" style={{ minHeight: 420 }}>
      <h3 style={{ marginTop: 0 }}>Questions by Difficulty</h3>
      <ResponsiveContainer width="100%" height={360}>
        <PieChart>
          <Pie
            data={filteredData}
            dataKey="count"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={110}
            label
          >
            {filteredData.map((_, i) => (
              <Cell key={i} fill={palette[i % palette.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "var(--card)",
              border: "1px solid var(--border)"
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
