import { useState, useContext } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Wallet, Mail, Lock, Eye, EyeOff, Zap, ShieldCheck } from 'lucide-react';

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const DemoCard = ({ role, name, email, color, onFill }) => (
  <button type="button" onClick={() => onFill(email)}
    style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 14px', cursor: 'pointer', transition: 'all 0.15s', width: '100%', textAlign: 'left', fontFamily: 'Inter, sans-serif' }}
    onMouseEnter={e => { e.currentTarget.style.background = `${color}18`; e.currentTarget.style.borderColor = `${color}40`; }}
    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
  >
    <div style={{ width: 34, height: 34, borderRadius: 9, background: `linear-gradient(135deg,${color},${color}bb)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: 'white', flexShrink: 0 }}>
      {name[0]}
    </div>
    <div style={{ flex: 1 }}>
      <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: 'white' }}>{name} <span style={{ fontSize: 11, fontWeight: 500, color: `${color}`, background: `${color}20`, padding: '1px 6px', borderRadius: 4 }}>{role}</span></p>
      <p style={{ margin: 0, fontSize: 11.5, color: 'rgba(148,163,184,0.65)' }}>{email}</p>
    </div>
    <Zap size={13} color="rgba(148,163,184,0.4)" />
  </button>
);

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });

  const fillDemo = (email) => { setValue('email', email); setValue('password', 'password123'); };

  const onSubmit = async (data) => {
    try { setError(''); await login(data.email, data.password); navigate('/'); }
    catch (err) { setError(err.response?.data?.message || 'Invalid email or password'); }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem', position: 'relative', overflow: 'hidden' }}>
      {/* Background glows */}
      <div style={{ position: 'fixed', top: '15%', left: '20%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', bottom: '10%', right: '15%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.10) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 420, position: 'relative' }}>
        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ display: 'inline-flex', width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg,#6366f1,#a855f7)', alignItems: 'center', justifyContent: 'center', marginBottom: 14, boxShadow: '0 16px 40px rgba(99,102,241,0.4), 0 4px 12px rgba(0,0,0,0.3)' }}>
            <Wallet size={26} color="white" />
          </div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: 'white', letterSpacing: '-0.03em' }}>Welcome back</h1>
          <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'rgba(100,116,139,0.8)' }}>Sign in to your ExpenseHub account</p>
        </div>

        <div className="card-dark" style={{ padding: '24px 26px' }}>
          {/* Demo cards */}
          <div style={{ marginBottom: 20 }}>
            <p style={{ margin: '0 0 8px', fontSize: 11, fontWeight: 700, color: 'rgba(100,116,139,0.6)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>⚡ Quick Access — 3 Demo Accounts</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <DemoCard role="Manager" name="Priya Sharma" email="manager@demo.com" color="#818cf8" onFill={fillDemo} />
              <DemoCard role="Employee" name="Rahul Verma" email="employee@demo.com" color="#34d399" onFill={fillDemo} />
              <DemoCard role="Employee" name="Anjali Mehta" email="anjali@demo.com" color="#fb923c" onFill={fillDemo} />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
            <span style={{ fontSize: 11.5, color: 'rgba(100,116,139,0.5)', whiteSpace: 'nowrap' }}>or sign in manually</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
          </div>

          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', padding: '10px 14px', borderRadius: 10, marginBottom: 16, fontSize: 13 }}>
              <ShieldCheck size={14} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(148,163,184,0.8)', marginBottom: 6 }}>Email address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={14} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'rgba(100,116,139,0.6)', pointerEvents: 'none' }} />
                <input {...register('email')} type="email" placeholder="you@company.com" className="input-dark" style={{ paddingLeft: 36, borderColor: errors.email ? 'rgba(239,68,68,0.4)' : undefined }} />
              </div>
              {errors.email && <p style={{ fontSize: 11.5, color: '#f87171', margin: '4px 0 0' }}>{errors.email.message}</p>}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(148,163,184,0.8)', marginBottom: 6 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={14} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'rgba(100,116,139,0.6)', pointerEvents: 'none' }} />
                <input {...register('password')} type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="input-dark" style={{ paddingLeft: 36, paddingRight: 40, borderColor: errors.password ? 'rgba(239,68,68,0.4)' : undefined }} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(100,116,139,0.6)', display: 'flex', alignItems: 'center' }}>
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p style={{ fontSize: 11.5, color: '#f87171', margin: '4px 0 0' }}>{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-primary" style={{ width: '100%', padding: '0.75rem', marginTop: 4 }}>
              {isSubmitting ? 'Signing in...' : 'Sign in →'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: 13, color: 'rgba(100,116,139,0.7)', margin: '18px 0 0' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#818cf8', fontWeight: 700, textDecoration: 'none' }}>Create one</Link>
          </p>
        </div>

        <p style={{ textAlign: 'center', fontSize: 11.5, color: 'rgba(100,116,139,0.4)', marginTop: 16 }}>
          All test accounts use password: <code style={{ color: 'rgba(148,163,184,0.6)', background: 'rgba(255,255,255,0.05)', padding: '1px 5px', borderRadius: 4 }}>password123</code>
        </p>
      </div>
    </div>
  );
}
