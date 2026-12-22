import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

interface Props {
  progress: Record<string, boolean>;
  total: number;
}

const COLORS = ["#8b5cf6", "#1c1c26"];

export default function Charts({ progress, total }: Props) {
  const done = Object.values(progress).filter(Boolean).length;
  const data = [
    { name: "done", value: done },
    { name: "todo", value: total - done },
  ];

  return (
    <div className="charts">
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={85}
            paddingAngle={2}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="charts-label">
        {done} / {total}
      </div>
    </div>
  );
}