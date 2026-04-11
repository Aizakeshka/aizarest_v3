import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { bookings, showToast } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', email: user?.email || '' });
  const [errors, setErrors] = useState({});

  const myBookings = bookings.filter(b => b.guestName === user?.name || b.guestName.includes(user?.name?.split(' ')[0]));

  const validate = () => {
    const e = {};
    if (!form.name || form.name.trim().length < 2) e.name = 'Минимум 2 символа';
    if (!form.phone) e.phone = 'Укажите номер телефона';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    updateProfile({ name: form.name, phone: form.phone });
    setEditing(false);
    showToast('Профиль обновлён!');
  };

  return (
    <div style={{ minHeight: '80vh', background: 'var(--cream)' }}>
      <div style={{ background: 'var(--black)', padding: '60px 0' }}>
        <div className="container">
          <p style={{ fontSize: 12, letterSpacing: 2, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 12 }}>Аккаунт</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: 'white' }}>Профиль</h1>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 24px', maxWidth: 800 }}>
        <div style={{ background: 'white', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
          {/* Avatar */}
          <div style={{ background: 'var(--black)', padding: '40px', display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{
              width: 80, height: 80, borderRadius: '50%', background: 'var(--gold)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 32, color: 'white', fontFamily: 'var(--font-display)',
            }}>{user?.avatar || user?.name?.[0]}</div>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'white', fontWeight: 300, marginBottom: 4 }}>{user?.name}</h2>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{user?.role === 'admin' ? '🔐 Администратор' : '👤 Пользователь'}</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Участник с {user?.joined}</p>
            </div>
          </div>

          {/* Info */}
          <div style={{ padding: '32px 40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 400 }}>Личные данные</h3>
              {!editing
                ? <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => setEditing(true)}>Редактировать</button>
                : <div style={{ display: 'flex', gap: 10 }}>
                    <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => { setEditing(false); setErrors({}); }}>Отмена</button>
                    <button className="btn btn-gold" style={{ fontSize: 12 }} onClick={handleSave}>Сохранить</button>
                  </div>
              }
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <div className="input-group">
                <label className="input-label">Имя и фамилия</label>
                {editing
                  ? <><input className={`input-field ${errors.name ? 'error' : ''}`} value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                      {errors.name && <p className="input-error">{errors.name}</p>}</>
                  : <p style={{ fontSize: 15, paddingTop: 8 }}>{user?.name}</p>
                }
              </div>
              <div className="input-group">
                <label className="input-label">Email</label>
                <p style={{ fontSize: 15, paddingTop: 8 }}>{user?.email}</p>
              </div>
              <div className="input-group">
                <label className="input-label">Телефон</label>
                {editing
                  ? <><input className={`input-field ${errors.phone ? 'error' : ''}`} value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
                      {errors.phone && <p className="input-error">{errors.phone}</p>}</>
                  : <p style={{ fontSize: 15, paddingTop: 8 }}>{user?.phone || '—'}</p>
                }
              </div>
              <div className="input-group">
                <label className="input-label">Роль</label>
                <p style={{ fontSize: 15, paddingTop: 8 }}>{user?.role === 'admin' ? 'Администратор' : 'Пользователь'}</p>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--gray-light)', padding: '24px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', gap: 32 }}>
              {[
                { label: 'Всего броней', value: myBookings.length },
                { label: 'Завершено', value: myBookings.filter(b => b.status === 'completed').length },
                { label: 'Отменено', value: myBookings.filter(b => b.status === 'cancelled').length },
              ].map(s => (
                <div key={s.label}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--gold)' }}>{s.value}</p>
                  <p style={{ fontSize: 11, color: 'var(--gray)', textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.label}</p>
                </div>
              ))}
            </div>
            <button className="btn btn-danger" style={{ fontSize: 12 }} onClick={logout}>Выйти из аккаунта</button>
          </div>
        </div>
      </div>

      <style>{`@media(max-width:640px){ div[style*="gridTemplateColumns: '1fr 1fr'"]{ grid-template-columns:1fr!important; } }`}</style>
    </div>
  );
}
