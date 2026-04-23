import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

/** Enterprise chart styles — Datadog/Grafana-inspired.
 *  Restrained mono-tone palette, dotted gridlines, tabular numerals. */

const tooltipStyle = {
  backgroundColor: "hsl(var(--popover))",
  border: "1px solid hsl(var(--border))",
  borderRadius: 4,
  fontSize: 11,
  color: "hsl(var(--popover-foreground))",
  boxShadow: "var(--shadow-elev)",
  padding: "6px 8px",
  fontVariantNumeric: "tabular-nums" as const,
};
const labelStyle = {
  color: "hsl(var(--muted-foreground))",
  fontSize: 10,
  textTransform: "uppercase" as const,
  letterSpacing: "0.06em",
  marginBottom: 2,
};
const axisStyle = {
  fontSize: 10,
  fill: "hsl(var(--muted-foreground))",
  fontVariantNumeric: "tabular-nums" as const,
};
const gridProps = {
  stroke: "hsl(var(--border))",
  strokeDasharray: "2 4",
  strokeOpacity: 0.7,
};

export const RequestsChart = ({ data }: { data: { time: string; requests: number; errors: number }[] }) => (
  <ResponsiveContainer width="100%" height={240}>
    <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
      <defs>
        <linearGradient id="reqFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.12} />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
        </linearGradient>
      </defs>
      <CartesianGrid {...gridProps} vertical={false} />
      <XAxis dataKey="time" tick={axisStyle} axisLine={false} tickLine={false} interval={3} tickMargin={6} />
      <YAxis
        tick={axisStyle}
        axisLine={false}
        tickLine={false}
        tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
        width={40}
      />
      <Tooltip
        contentStyle={tooltipStyle}
        labelStyle={labelStyle}
        cursor={{ stroke: "hsl(var(--muted-foreground))", strokeOpacity: 0.4, strokeWidth: 1, strokeDasharray: "3 3" }}
        formatter={(v: number) => [v.toLocaleString(), "Requests"]}
      />
      <Area
        type="monotone"
        dataKey="requests"
        stroke="hsl(var(--primary))"
        strokeWidth={1.5}
        fill="url(#reqFill)"
        activeDot={{ r: 3, strokeWidth: 1.5, stroke: "hsl(var(--background))" }}
      />
    </AreaChart>
  </ResponsiveContainer>
);

export const RevenueChart = ({ data }: { data: { month: string; revenue: number; mrr: number }[] }) => (
  <ResponsiveContainer width="100%" height={240}>
    <LineChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
      <CartesianGrid {...gridProps} vertical={false} />
      <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} tickMargin={6} />
      <YAxis
        tick={axisStyle}
        axisLine={false}
        tickLine={false}
        tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
        width={44}
      />
      <Tooltip
        contentStyle={tooltipStyle}
        labelStyle={labelStyle}
        formatter={(v: number, name: string) => [`$${v.toLocaleString()}`, name === "mrr" ? "MRR" : "Revenue"]}
        cursor={{ stroke: "hsl(var(--border))", strokeWidth: 1 }}
      />
      <Legend
        wrapperStyle={{ fontSize: 11, color: "hsl(var(--muted-foreground))", paddingTop: 4 }}
        iconType="plainline"
        iconSize={12}
        formatter={(v) => (v === "mrr" ? "MRR" : "Total revenue")}
      />
      <Line
        type="monotone"
        dataKey="revenue"
        stroke="hsl(var(--foreground))"
        strokeWidth={1.75}
        dot={false}
        activeDot={{ r: 3, strokeWidth: 1.5, stroke: "hsl(var(--background))" }}
      />
      <Line
        type="monotone"
        dataKey="mrr"
        stroke="hsl(var(--muted-foreground))"
        strokeWidth={1.5}
        strokeDasharray="3 3"
        dot={false}
        activeDot={{ r: 3, strokeWidth: 1.5, stroke: "hsl(var(--background))" }}
      />
    </LineChart>
  </ResponsiveContainer>
);

export const TopApisChart = ({ data }: { data: { name: string; requests: number }[] }) => (
  <ResponsiveContainer width="100%" height={240}>
    <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, left: 4, bottom: 0 }}>
      <CartesianGrid {...gridProps} horizontal={false} />
      <XAxis
        type="number"
        tick={axisStyle}
        axisLine={false}
        tickLine={false}
        tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
        tickMargin={4}
      />
      <YAxis
        type="category"
        dataKey="name"
        tick={{ ...axisStyle, fontSize: 11, fill: "hsl(var(--foreground))" }}
        axisLine={false}
        tickLine={false}
        width={96}
      />
      <Tooltip
        contentStyle={tooltipStyle}
        labelStyle={labelStyle}
        cursor={{ fill: "hsl(var(--muted) / 0.5)" }}
        formatter={(v: number) => [v.toLocaleString(), "Requests"]}
      />
      <Bar dataKey="requests" fill="hsl(var(--foreground))" radius={[0, 2, 2, 0]} barSize={10} />
    </BarChart>
  </ResponsiveContainer>
);

export const StatusPieChart = ({ data }: { data: { name: string; value: number; color: string }[] }) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="flex flex-col sm:flex-row items-center gap-5">
      <div className="relative w-[160px] h-[160px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={74}
              paddingAngle={1}
              stroke="hsl(var(--card))"
              strokeWidth={2}
              isAnimationActive
            >
              {data.map((d, i) => <Cell key={i} fill={d.color} />)}
            </Pie>
            <Tooltip
              contentStyle={tooltipStyle}
              labelStyle={labelStyle}
              formatter={(v: number, name: string) => [`${v}%`, name]}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-[9px] uppercase tracking-[0.1em] text-muted-foreground font-semibold">Total</div>
          <div className="text-[17px] font-semibold tracking-tight tabular-nums leading-none mt-1">{total.toFixed(1)}%</div>
        </div>
      </div>
      <ul className="flex-1 w-full space-y-1.5 min-w-0">
        {data.map((d) => (
          <li key={d.name} className="flex items-center gap-2 text-[12px]">
            <span className="h-2 w-2 rounded-sm shrink-0" style={{ backgroundColor: d.color }} />
            <span className="text-foreground/90 truncate flex-1">{d.name}</span>
            <span className="mono text-muted-foreground tabular-nums shrink-0">{d.value.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const LatencyChart = ({ data }: { data: { time: string; latency: number }[] }) => (
  <ResponsiveContainer width="100%" height={200}>
    <LineChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
      <CartesianGrid {...gridProps} vertical={false} />
      <XAxis dataKey="time" tick={axisStyle} axisLine={false} tickLine={false} interval={3} tickMargin={6} />
      <YAxis
        tick={axisStyle}
        axisLine={false}
        tickLine={false}
        tickFormatter={(v) => `${v}ms`}
        width={40}
      />
      <Tooltip
        contentStyle={tooltipStyle}
        labelStyle={labelStyle}
        formatter={(v: number) => [`${v} ms`, "p50 latency"]}
        cursor={{ stroke: "hsl(var(--muted-foreground))", strokeOpacity: 0.4, strokeWidth: 1, strokeDasharray: "3 3" }}
      />
      <Line
        type="monotone"
        dataKey="latency"
        stroke="hsl(var(--foreground))"
        strokeWidth={1.5}
        dot={false}
        activeDot={{ r: 3, strokeWidth: 1.5, stroke: "hsl(var(--background))" }}
      />
    </LineChart>
  </ResponsiveContainer>
);
