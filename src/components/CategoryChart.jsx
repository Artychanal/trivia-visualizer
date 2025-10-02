import { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LabelList
} from "recharts";

function decodeHtml(str = "") {
  const txt = document.createElement("textarea");
  txt.innerHTML = str;
  return txt.value;
}

function prettify(name) {
  return decodeHtml(
    name
      .replace(/^Entertainment:\s*/i, "Ent: ")
      .replace(/^Science:\s*/i, "Sci: ")
      .replace(/^General Knowledge$/i, "General")
  );
}

function ellipsize(s, n = 28) {
  const t = s.trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
}

export default function CategoryChart({ data, filter }) {
  const prepared = useMemo(() => {
    const arr = filter ? data.filter((d) => d.name === filter) : [...data];
    return arr
      .sort((a, b) => b.count - a.count)
      .map((d) => {
        const full = prettify(d.name);
        return { ...d, label: ellipsize(full), full };
      });
  }, [data, filter]);

  return (
    <div className="card" style={{ minHeight: 460 }}>
      <h3 style={{ marginTop: 0 }}>Questions by Category</h3>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={prepared}
          layout="vertical"
          barSize={18}
          barCategoryGap={12}
          margin={{ top: 16, right: 80, bottom: 30, left: 50 }}
        >
          <XAxis
            type="number"
            allowDecimals={false}
            domain={[0, (dataMax) => Math.ceil(dataMax * 1.2)]}
            tick={{ fill: "var(--muted)", fontSize: 12 }}
            label={{
              value: "Number of Questions",
              position: "bottom",
              offset: 0,
              fill: "var(--muted)",
              fontSize: 12
            }}
          />

          <YAxis
            type="category"
            dataKey="label"
            width={230}
            tick={{ fill: "var(--text)", fontSize: 12 }}
            interval={0}
            label={{
              value: "Category",
              angle: -90,
              position: "insideLeft",
              fill: "var(--muted)",
              fontSize: 12,
              offset: 20
            }}
          />

          <Tooltip
            contentStyle={{
              background: "var(--card)",
              border: "1px solid var(--border)"
            }}
            labelStyle={{ color: "var(--muted)" }}
            formatter={(v) => [`${v}`, "questions"]}
            labelFormatter={(label, payload) => {
              const item = payload?.[0]?.payload;
              return item?.full || label;
            }}
          />

          <Bar dataKey="count" fill="var(--accent)" radius={[0, 4, 4, 0]}>
            <LabelList
              dataKey="count"
              position="right"
              offset={8}
              fill="var(--text)"
              fontSize={12}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
