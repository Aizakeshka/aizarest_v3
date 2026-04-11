import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from '../components/ui/Icon';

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

  const Field = ({ name, label, type = 'text', placeholder, icon }) => (
    <div className="input-group">
      <label className="input-label">{label}</label>
      <div style={{ position: 'relative' }}>
        <input type={type} className={`input-field ${errors[name] ? 'error' : ''}`}
          placeholder={placeholder}
          value={form[name]}
          onChange={e => setForm(p => ({ ...p, [name]: e.target.value }))}
          style={icon ? { paddingLeft: 40 } : {}}
        />
        {icon && <Icon name={icon} size={16} style={{ position: 'absolute', left: 14, top: 13, color: 'var(--text-muted)', pointerEvents: 'none' }} />}
      </div>
      {errors[name] && <p className="input-error">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="auth-layout" style={{ background: 'var(--bg)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '64px 24px', flex: 1 }}>
        <div style={{ width: '100%', maxWidth: 480 }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color: 'var(--text)' }}>Aiza</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color: 'var(--gold)', fontStyle: 'italic' }}>Rest</span>
            </Link>
          </div>

          <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', padding: '48px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 400, marginBottom: 8, color: 'var(--text)' }}>Создать аккаунт</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 32 }}>
              Уже есть аккаунт? <Link to="/login" style={{ color: 'var(--gold)', fontWeight: 500, marginLeft: 4 }}>Войти</Link>
            </p>

            {apiError && (
              <div style={{ background: 'var(--error-bg)', border: '1px solid rgba(231, 76, 60, 0.2)', borderRadius: 'var(--radius)', padding: '14px 16px', marginBottom: 24, fontSize: 13.5, color: 'var(--error)', display: 'flex', alignItems: 'center', gap: 12 }}>
                <Icon name="alert-circle" size={18} />
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <Field name="name" label="Имя и фамилия" icon="user" placeholder="Айгуль Маматова" />
              <Field name="email" label="Электронная почта" icon="mail" type="email" placeholder="name@example.com" />
              <Field name="phone" label="Номер телефона" icon="phone" type="tel" placeholder="+996 700 123 456" />
              
              <div className="grid-2">
                <Field name="password" label="Пароль" icon="lock" type="password" placeholder="Минимум 6 символов" />
                <Field name="confirm" label="Подтвердите пароль" type="password" placeholder="Повторите пароль" />
              </div>

              <button type="submit" className="btn btn-gold" disabled={loading}
                style={{ width: '100%', justifyContent: 'center', marginTop: 12, padding: '15px', fontSize: 14 }}>
                {loading ? <><span className="btn-spinner" /> Создание...</> : 'Создать аккаунт'}
              </button>

              <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.6, marginTop: 8 }}>
                Регистрируясь, вы соглашаетесь с <span style={{ color: 'var(--gold)' }}>условиями использования</span> платформы и <span style={{ color: 'var(--gold)' }}>политикой конфиденциальности</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
