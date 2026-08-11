"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface PipelineFunnelChartProps {
  data: Array<{ stage: string; count: number; status: string }>;
}

const COLORS = [
  "#94a3b8",
  "#64748b",
  "#6b7a46",
  "#7c8f52",
  "#4f86c6",
  "#6366f1",
  "#8b5cf6",
  "#a855f7",
  "#f59e0b",
  "#f97316",
  "#eab308",
  "#22c55e",
];

export function PipelineFunnelChart({ data }: PipelineFunnelChartProps) {
  const filtered = data.filter((d) => d.count > 0);

  if (filtered.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground text-sm">
        Sin datos en el pipeline
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis
          dataKey="stage"
          tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
          angle={-40}
          textAnchor="end"
          height={70}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
        />
        <Tooltip
          contentStyle={{
            background: "hsl(var(--popover))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "8px",
            fontSize: "12px",
            color: "hsl(var(--popover-foreground))",
          }}
          cursor={{ fill: "hsl(var(--accent))" }}
          formatter={(value: number) => [value, "Empresas"]}
        />
        <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={40}>
          {data.map((_entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
