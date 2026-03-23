import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { ChevronLeft, ChevronRight, Filter, CheckCircle, XCircle, Clock } from 'lucide-react';
import { formatINR } from '../utils/currency';

const STATUS = {
  Pending:  { cls: 'badge-pending',  icon: Clock,  label: 'Pending' },
  Approved: { cls: 'badge-approved', icon: CheckCircle, label: 'Approved' },
  Rejected: { cls: 'badge-rejected', icon: XCircle, label: 'Rejected' },
};

const CategoryChip = ({ cat }) => {
  const colors = { Travel: '#818cf8', Meals: '#34d399', Software: '#c084fc', Supplies: '#fb923c', Other: '#f472b6' };
  const c = colors[cat] || '#94a3b8';
  return (
    <span style={{ fontSize: 11.5, fontWeight: 600, padding: '3px 9px', borderRadius: 6, background: `${c}18`, color: c, border: `1px solid ${c}30` }}>{cat}</span>
  );
};

const SELECT_STYLE = {
  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)',
  borderRadius: 8, padding: '6px 10px', fontSize: 12.5, fontWeight: 500,
  color: 'rgba(203,213,225,0.85)', fontFamily: 'Inter, sans-serif', outline: 'none', cursor: 'pointer',
};

export default function ExpenseTable({ refreshTrigger }) {
  const { user } = useContext(AuthContext);
  const [expenses, setExpenses] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchExpenses(); }, [page, statusFilter, categoryFilter, refreshTrigger]);

  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/api/expenses', {
        params: { page, limit: 8, status: statusFilter, category: categoryFilter }
      });
      setExpenses(data.expenses);
      setTotalPages(data.pages);
      setTotal(data.total);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await api.put(`/api/expenses/${id}/status`, { status: newStatus });
      fetchExpenses();
    } catch { alert('Failed to update status'); }
  };

  const isManager = user?.role === 'manager';
  const colCount = isManager ? 7 : 6;

  return (
    <div className="glass rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
      {/* Header */}
      <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: 'white' }}>Expense Records</h3>
          <p style={{ margin: '2px 0 0', fontSize: 12, color: 'rgba(100,116,139,0.8)' }}>{total} total entries</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Filter size={13} color="rgba(100,116,139,0.6)" />
          <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }} style={SELECT_STYLE}>
            <option value="" style={{ background: '#0f172a' }}>All Statuses</option>
            <option value="Pending" style={{ background: '#0f172a' }}>Pending</option>
            <option value="Approved" style={{ background: '#0f172a' }}>Approved</option>
            <option value="Rejected" style={{ background: '#0f172a' }}>Rejected</option>
          </select>
          <select value={categoryFilter} onChange={e => { setCategoryFilter(e.target.value); setPage(1); }} style={SELECT_STYLE}>
            <option value="" style={{ background: '#0f172a' }}>All Categories</option>
            {['Travel','Meals','Supplies','Software','Other'].map(c => <option key={c} value={c} style={{ background: '#0f172a' }}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              {['Date', 'Description', 'Employee', 'Category', 'Amount', 'Status', ...(isManager ? ['Action'] : [])].map(h => (
                <th key={h} style={{ textAlign: h === 'Amount' ? 'right' : 'left', padding: '10px 20px', fontSize: 11, fontWeight: 700, color: 'rgba(100,116,139,0.7)', textTransform: 'uppercase', letterSpacing: '0.07em', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={colCount} style={{ padding: '48px 20px', textAlign: 'center', color: 'rgba(100,116,139,0.6)', fontSize: 13 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <svg style={{ width: 24, height: 24, animation: 'spin 1s linear infinite', color: '#818cf8' }} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25"/><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                  Loading expenses...
                </div>
              </td></tr>
            ) : expenses.length === 0 ? (
              <tr><td colSpan={colCount} style={{ padding: '48px 20px', textAlign: 'center', color: 'rgba(100,116,139,0.5)', fontSize: 13 }}>
                No expenses found for the selected filters.
              </td></tr>
            ) : (
              expenses.map((exp, idx) => {
                const s = STATUS[exp.status] || STATUS.Pending;
                const SIcon = s.icon;
                return (
                  <tr key={exp._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: idx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)', transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                    onMouseLeave={e => e.currentTarget.style.background = idx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)'}
                  >
                    <td style={{ padding: '13px 20px', color: 'rgba(100,116,139,0.7)', whiteSpace: 'nowrap', fontSize: 12.5 }}>
                      {new Date(exp.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td style={{ padding: '13px 20px', fontWeight: 600, color: 'rgba(226,232,240,0.95)', maxWidth: 260 }}>
                      <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{exp.title}</span>
                    </td>
                    <td style={{ padding: '13px 20px', color: 'rgba(148,163,184,0.75)', whiteSpace: 'nowrap', fontSize: 12.5 }}>
                      {exp.userId?.name || '—'}
                    </td>
                    <td style={{ padding: '13px 20px' }}>
                      <CategoryChip cat={exp.category} />
                    </td>
                    <td style={{ padding: '13px 20px', textAlign: 'right', fontWeight: 700, color: 'white', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                      {formatINR(exp.amount)}
                    </td>
                    <td style={{ padding: '13px 20px' }}>
                      <span className={s.cls} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, fontWeight: 600, padding: '4px 10px', borderRadius: 6 }}>
                        <SIcon size={11} /> {s.label}
                      </span>
                    </td>
                    {isManager && (
                      <td style={{ padding: '13px 20px' }}>
                        {exp.status === 'Pending' && (
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button onClick={() => updateStatus(exp._id, 'Approved')} className="btn-success">
                              <CheckCircle size={11} /> Approve
                            </button>
                            <button onClick={() => updateStatus(exp._id, 'Rejected')} className="btn-danger">
                              <XCircle size={11} /> Reject
                            </button>
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ padding: '14px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p style={{ fontSize: 12.5, color: 'rgba(100,116,139,0.7)', margin: 0 }}>
          Page <strong style={{ color: 'white' }}>{page}</strong> of <strong style={{ color: 'white' }}>{totalPages || 1}</strong>
        </p>
        <div style={{ display: 'flex', gap: 6 }}>
          {[{Icon: ChevronLeft, action: () => setPage(p=>p-1), disabled: page===1}, {Icon: ChevronRight, action: () => setPage(p=>p+1), disabled: page>=totalPages}].map(({Icon, action, disabled}, i) => (
            <button key={i} onClick={action} disabled={disabled} style={{
              width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: 8, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.35 : 1,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(148,163,184,0.8)',
              transition: 'all 0.15s', fontFamily: 'Inter, sans-serif',
            }}>
              <Icon size={14} />
            </button>
          ))}
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
