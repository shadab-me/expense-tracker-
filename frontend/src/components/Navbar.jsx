import { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Wallet, LayoutDashboard, LogOut, User } from 'lucide-react';

const roleColors = {
  manager: { bg: 'rgba(99,102,241,0.15)', color: '#818cf8', label: 'Manager' },
  employee: { bg: 'rgba(16,185,129,0.15)', color: '#34d399', label: 'Employee' },
};

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const rc = roleColors[user?.role] || roleColors.employee;

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(6,11,24,0.85)',
      backdropFilter: 'blur(24px) saturate(180%)',
      WebkitBackdropFilter: 'blur(24px) saturate(180%)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: 'linear-gradient(135deg,#6366f1,#a855f7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(99,102,241,0.4)'
          }}>
            <Wallet size={18} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: 18, color: 'white', letterSpacing: '-0.03em' }}>
            Expense<span style={{ background: 'linear-gradient(135deg,#818cf8,#c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Hub</span>
          </span>
        </Link>

        {/* Center nav — only when logged in */}
        {user && (
          <nav style={{ display: 'flex', gap: 4 }}>
            <Link to="/" style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 14px', borderRadius: 8, textDecoration: 'none',
              fontSize: 13.5, fontWeight: 600,
              background: location.pathname === '/' ? 'rgba(99,102,241,0.15)' : 'transparent',
              color: location.pathname === '/' ? '#818cf8' : 'rgba(148,163,184,0.8)',
              border: location.pathname === '/' ? '1px solid rgba(99,102,241,0.25)' : '1px solid transparent',
              transition: 'all 0.15s',
            }}>
              <LayoutDashboard size={15} />
              Dashboard
            </Link>
          </nav>
        )}

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {user ? (
            <>
              {/* User pill */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'linear-gradient(135deg,#6366f1,#a855f7)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 13, color: 'white', flexShrink: 0,
                }}>
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <div style={{ lineHeight: 1.2 }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: 'white' }}>{user.name}</p>
                  <span style={{ fontSize: 10.5, fontWeight: 600, padding: '1px 7px', borderRadius: 4, background: rc.bg, color: rc.color }}>
                    {rc.label}
                  </span>
                </div>
              </div>

              <button onClick={handleLogout} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 12px', borderRadius: 8, cursor: 'pointer',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                color: 'rgba(148,163,184,0.8)', fontSize: 13, fontWeight: 500,
                transition: 'all 0.15s', fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; e.currentTarget.style.color = '#f87171'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.25)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = 'rgba(148,163,184,0.8)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
              >
                <LogOut size={14} />
                Logout
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', gap: 8 }}>
              <Link to="/login" style={{ padding: '7px 16px', borderRadius: 8, textDecoration: 'none', fontSize: 13.5, fontWeight: 600, color: 'rgba(148,163,184,0.8)', border: '1px solid rgba(255,255,255,0.08)', transition: 'all 0.15s' }}>Login</Link>
              <Link to="/register" className="btn-primary" style={{ padding: '7px 16px', fontSize: 13.5 }}>Register</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
