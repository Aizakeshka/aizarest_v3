import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Введите email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Некорректный email';
    if (!form.password) e.password = 'Введите пароль';
    else if (form.password.length < 6) e.password = 'Минимум 6 символов';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setApiError('');
    try {
      await login(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    if (role === 'admin') setForm({ email: 'admin@aizarest.kg', password: 'admin123' });
    else setForm({ email: 'user@aizarest.kg', password: 'user123' });
    setErrors({});
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      {/* Left decorative */}
      <div style={{
        background: 'var(--black)', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '80px 60px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1550966871-3ed3cbe818b0?w=800&q=80)',
          backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.2,
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'baseline', gap: 6, marginBottom: 60 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'white' }}>Aiza</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--gold)', fontStyle: 'italic' }}>Rest</span>
          </Link>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 300, color: 'white', lineHeight: 1.2, marginBottom: 20 }}>
            Добро пожаловать<br />
            <span style={{ fontStyle: 'italic', color: 'var(--gold)' }}>обратно</span>
          </h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
            Войдите в аккаунт, чтобы управлять своими бронированиями и открыть доступ ко всем возможностям платформы.
          </p>
          <div style={{ marginTop: 60, padding: '24px', background: 'rgba(201,168,76,0.15)', borderLeft: '3px solid var(--gold)', borderRadius: 'var(--radius)' }}>
            <p style={{ fontSize: 12, color: 'var(--gold)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 }}>Демо аккаунты</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>
              <strong style={{ color: 'white' }}>Пользователь:</strong> user@aizarest.kg / user123
            </p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
              <strong style={{ color: 'white' }}>Администратор:</strong> admin@aizarest.kg / admin123
            </p>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px', background: 'var(--cream)' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 300, marginBottom: 8 }}>Вход</h1>
          <p style={{ fontSize: 14, color: 'var(--gray)', marginBottom: 40 }}>
            Нет аккаунта? <Link to="/register" style={{ color: 'var(--gold)' }}>Зарегистрируйтесь</Link>
          </p>

          <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
            <button className="btn btn-ghost" style={{ flex: 1, fontSize: 12 }} onClick={() => fillDemo('user')}>👤 Демо пользователь</button>
            <button className="btn btn-ghost" style={{ flex: 1, fontSize: 12 }} onClick={() => fillDemo('admin')}>🔐 Демо админ</button>
          </div>

          {apiError && (
            <div style={{ background: '#fdf2f1', border: '1px solid var(--error)', borderRadius: 'var(--radius)', padding: '12px 16px', marginBottom: 20, fontSize: 14, color: 'var(--error)' }}>
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="input-group">
              <label className="input-label">Email</label>
              <input type="email" className={`input-field ${errors.email ? 'error' : ''}`}
                placeholder="your@email.com"
                value={form.email}
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
              {errors.email && <p className="input-error">{errors.email}</p>}
            </div>

            <div className="input-group">
              <label className="input-label">Пароль</label>
              <input type="password" className={`input-field ${errors.password ? 'error' : ''}`}
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
              {errors.password && <p className="input-error">{errors.password}</p>}
            </div>

            <button type="submit" className="btn btn-gold" disabled={loading}
              style={{ width: '100%', justifyContent: 'center', marginTop: 8, padding: '14px' }}>
              {loading ? 'Вход...' : 'Войти'}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: '1fr 1fr'"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="opacity: 0.2"] { display: none; }
        }
      `}</style>
    </div>
  );
}
