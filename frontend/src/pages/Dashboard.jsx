import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { TrendingUp, Clock, CheckCircle, XCircle, IndianRupee, ArrowUpRight } from 'lucide-react';
import { formatINR } from '../utils/currency';
import api from '../utils/api';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseTable from '../components/ExpenseTable';
import ReportChart from '../components/ReportChart';

const StatCard = ({ label, value, icon: Icon, iconBg, iconColor, trend, trendLabel }) => (
  <div className="glass rounded-2xl p-5 relative overflow-hidden group" style={{ transition: 'border-color 0.2s' }}>
    <div style={{ position: 'absolute', top: -30, right: -30, width: 100, height: 100, borderRadius: '50%', background: iconBg, opacity: 0.3, transition: 'opacity 0.3s' }} className="group-hover:opacity-50" />
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
      <div>
        <p style={{ fontSize: 12, fontWeight: 600, color: 'rgba(100,116,139,0.9)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>{label}</p>
        <p style={{ fontSize: 26, fontWeight: 800, color: 'white', margin: '6px 0 0', letterSpacing: '-0.03em', lineHeight: 1 }}>{value}</p>
        {trendLabel && (
          <p style={{ fontSize: 11, fontWeight: 500, color: 'rgba(100,116,139,0.7)', margin: '6px 0 0' }}>{trendLabel}</p>
        )}
      </div>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon size={20} color={iconColor} />
      </div>
    </div>
  </div>
);

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0, pendingAmount: 0 });

  useEffect(() => { fetchStats(); }, [refreshTrigger]);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/api/expenses', { params: { limit: 1000 } });
      const exps = data.expenses || [];
      setStats({
        total: exps.reduce((s, e) => s + e.amount, 0),
        pending: exps.filter(e => e.status === 'Pending').length,
        approved: exps.filter(e => e.status === 'Approved').length,
        rejected: exps.filter(e => e.status === 'Rejected').length,
        pendingAmount: exps.filter(e => e.status === 'Pending').reduce((s, e) => s + e.amount, 0),
      });
    } catch (_) {}
  };

  const handleExpenseAdded = () => setRefreshTrigger(prev => prev + 1);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = user?.name?.split(' ')[0];

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '2rem 1.5rem 4rem' }} className="space-y-6 page-glow">
      {/* ── Header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: 'white', margin: 0, letterSpacing: '-0.03em' }}>
            {greeting}, <span className="gradient-text">{firstName}</span> 👋
          </h1>
          <p style={{ fontSize: 13.5, color: 'rgba(100,116,139,0.8)', margin: '4px 0 0' }}>
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div style={{ padding: '6px 14px', borderRadius: 10, background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', fontSize: 12, fontWeight: 600, color: '#818cf8' }}>
          {user?.role === 'manager' ? '👔 Manager View – All Expenses' : '👤 My Expenses'}
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Submitted"
          value={formatINR(stats.total)}
          icon={IndianRupee}
          iconBg="rgba(99,102,241,0.2)"
          iconColor="#818cf8"
          trendLabel={`${(stats.approved + stats.pending + stats.rejected)} expense entries`}
        />
        <StatCard
          label="Pending Approval"
          value={stats.pending}
          icon={Clock}
          iconBg="rgba(251,191,36,0.2)"
          iconColor="#fbbf24"
          trendLabel={`Worth ${formatINR(stats.pendingAmount)}`}
        />
        <StatCard
          label="Approved"
          value={stats.approved}
          icon={CheckCircle}
          iconBg="rgba(16,185,129,0.2)"
          iconColor="#34d399"
          trendLabel="Cleared for reimbursement"
        />
        <StatCard
          label="Rejected"
          value={stats.rejected}
          icon={XCircle}
          iconBg="rgba(239,68,68,0.2)"
          iconColor="#f87171"
          trendLabel="Action required"
        />
      </div>

      {/* ── Form + Chart ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <ExpenseForm onExpenseAdded={handleExpenseAdded} />
        </div>
        <div className="lg:col-span-2">
          <ReportChart refreshTrigger={refreshTrigger} />
        </div>
      </div>

      {/* ── Expense Table ── */}
      <ExpenseTable refreshTrigger={refreshTrigger} />
    </div>
  );
}
