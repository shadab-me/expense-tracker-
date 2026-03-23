import { useState, useEffect } from 'react';
import api from '../utils/api';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PieChartIcon } from 'lucide-react';
import { formatINR } from '../utils/currency';

const COLORS = ['#818cf8', '#34d399', '#c084fc', '#fb923c', '#f472b6'];
const CAT_COLORS = { Travel: '#818cf8', Meals: '#34d399', Software: '#c084fc', Supplies: '#fb923c', Other: '#f472b6' };

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '10px 14px', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: 'rgba(148,163,184,0.8)' }}>{payload[0].name}</p>
        <p style={{ margin: '4px 0 0', fontSize: 16, fontWeight: 800, color: 'white' }}>{formatINR(payload[0].value)}</p>
        <p style={{ margin: '2px 0 0', fontSize: 11, color: 'rgba(100,116,139,0.7)' }}>{payload[0].payload.count} expense{payload[0].payload.count !== 1 ? 's' : ''}</p>
      </div>
    );
  }
  return null;
};

const CustomLegend = ({ payload }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px', justifyContent: 'center', marginTop: 8 }}>
    {payload?.map(({ value }) => (
      <div key={value} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: CAT_COLORS[value] || '#94a3b8', flexShrink: 0 }} />
        <span style={{ fontSize: 11.5, color: 'rgba(148,163,184,0.75)', fontWeight: 500 }}>{value}</span>
      </div>
    ))}
  </div>
);

export default function ReportChart({ refreshTrigger }) {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => { fetchReport(); }, [refreshTrigger]);

  const fetchReport = async () => {
    try {
      const res = await api.get('/api/expenses/report');
      const formatted = res.data.map(item => ({
        name: item._id, value: Math.round(item.totalAmount), count: item.count
      }));
      setData(formatted);
      setTotal(formatted.reduce((s, d) => s + d.value, 0));
    } catch (e) { console.error(e); }
  };

  return (
    <div className="card-dark h-full" style={{ display: 'flex', flexDirection: 'column', minHeight: 300 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <PieChartIcon size={18} color="#c084fc" />
        </div>
        <div>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: 'white' }}>Spending Breakdown</h3>
          <p style={{ margin: '2px 0 0', fontSize: 12, color: 'rgba(100,116,139,0.8)' }}>
            Total: <strong style={{ color: 'white' }}>{formatINR(total)}</strong>
          </p>
        </div>
      </div>

      {data.length === 0 ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(100,116,139,0.5)', fontSize: 13, flexDirection: 'column', gap: 8 }}>
          <PieChartIcon size={32} style={{ opacity: 0.3 }} />
          No expense data yet
        </div>
      ) : (
        <div style={{ flex: 1, minHeight: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="48%" innerRadius="45%" outerRadius="70%" paddingAngle={3} dataKey="value" strokeWidth={0}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={CAT_COLORS[entry.name] || COLORS[0]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend content={<CustomLegend />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Category breakdown list */}
      {data.length > 0 && (
        <div style={{ marginTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {data.sort((a,b) => b.value - a.value).map(item => (
            <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 3, height: 20, borderRadius: 2, background: CAT_COLORS[item.name] || '#94a3b8', flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: 'rgba(148,163,184,0.75)', flex: 1, fontWeight: 500 }}>{item.name}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: 'white' }}>{formatINR(item.value)}</span>
              <span style={{ fontSize: 10.5, color: 'rgba(100,116,139,0.6)', background: 'rgba(255,255,255,0.05)', padding: '1px 6px', borderRadius: 4 }}>{Math.round(item.value / total * 100)}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
