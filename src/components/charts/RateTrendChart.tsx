import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area, BarChart, Bar } from 'recharts';
import { RateHistoryPoint } from '@/types';

interface Props {
  data: RateHistoryPoint[];
  type?: 'line' | 'area' | 'bar';
  height?: number;
}

export function RateTrendChart({ data, type = 'line', height = 320 }: Props) {
  if (type === 'bar') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="date" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip />
          <Bar dataKey="liveBirdRate" fill="#0B5ED7" radius={[12, 12, 0, 0]} />
          <Bar dataKey="skinlessChicken" fill="#E53935" radius={[12, 12, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (type === 'area') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="blueArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0B5ED7" stopOpacity={0.35}/>
              <stop offset="95%" stopColor="#0B5ED7" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="date" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip />
          <Area type="monotone" dataKey="farmRate" stroke="#0B5ED7" fill="url(#blueArea)" strokeWidth={3} />
          <Area type="monotone" dataKey="eggsRate" stroke="#F7B731" fill="rgba(247,183,49,0.16)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="date" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} />
        <Tooltip />
        <Line type="monotone" dataKey="farmRate" stroke="#0B5ED7" strokeWidth={3} dot={false} />
        <Line type="monotone" dataKey="liveBirdRate" stroke="#E53935" strokeWidth={3} dot={false} />
        <Line type="monotone" dataKey="dressedChicken" stroke="#F7B731" strokeWidth={3} dot={false} />
        <Line type="monotone" dataKey="skinlessChicken" stroke="#071229" strokeWidth={3} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
