import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name || form.name.trim().length < 2) e.name = 'Минимум 2 символа';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Некорректный email';
    if (!form.phone) e.phone = 'Укажите номер';
    if (!form.password || form.password.length < 6) e.password = 'Минимум 6 символов';
    if (form.password !== form.confirm) e.confirm = 'Пароли не совпадают';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setApiError('');
    try {
      await register(form.name, form.email, form.password, form.phone);
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ name, label, type = 'text', placeholder }) => (
    <div className="input-group">
      <label className="input-label">{label}</label>
      <input type={type} className={`input-field ${errors[name] ? 'error' : ''}`}
        placeholder={placeholder}
        value={form[name]}
        onChange={e => setForm(p => ({ ...p, [name]: e.target.value }))} />
      {errors[name] && <p className="input-error">{errors[name]}</p>}
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      <div style={{ width: '100%', maxWidth: 520 }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <Link to="/">
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>Aiza</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--gold)', fontStyle: 'italic' }}>Rest</span>
          </Link>
        </div>

        <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '48px 40px', boxShadow: 'var(--shadow)' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 300, marginBottom: 8 }}>Регистрация</h1>
          <p style={{ fontSize: 14, color: 'var(--gray)', marginBottom: 36 }}>
            Уже есть аккаунт? <Link to="/login" style={{ color: 'var(--gold)' }}>Войти</Link>
          </p>

          {apiError && (
            <div style={{ background: '#fdf2f1', border: '1px solid var(--error)', borderRadius: 'var(--radius)', padding: '12px 16px', marginBottom: 20, fontSize: 14, color: 'var(--error)' }}>
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Field name="name" label="Имя и фамилия" placeholder="Айгуль Маматова" />
            <Field name="email" label="Email" type="email" placeholder="your@email.kg" />
            <Field name="phone" label="Номер телефона" type="tel" placeholder="+996 700 123 456" />
            <Field name="password" label="Пароль" type="password" placeholder="Минимум 6 символов" />
            <Field name="confirm" label="Подтвердите пароль" type="password" placeholder="Повторите пароль" />

            <button type="submit" className="btn btn-gold" disabled={loading}
              style={{ width: '100%', justifyContent: 'center', marginTop: 8, padding: '14px' }}>
              {loading ? 'Создание аккаунта...' : 'Создать аккаунт'}
            </button>

            <p style={{ fontSize: 12, color: 'var(--gray)', textAlign: 'center', lineHeight: 1.6 }}>
              Регистрируясь, вы соглашаетесь с <span style={{ color: 'var(--gold)' }}>условиями использования</span> сервиса AizaRest
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
