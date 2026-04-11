import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { ConfirmModal, EmptyState } from '../components/UI';

const STATUS_LABELS = { confirmed: 'Подтверждено', pending: 'Ожидает', cancelled: 'Отменено', completed: 'Завершено' };
const STATUS_BADGE = { confirmed: 'badge-green', pending: 'badge-gold', cancelled: 'badge-red', completed: 'badge-gray' };

export default function Dashboard() {
  const { user } = useAuth();
  const { bookings, updateBooking, deleteBooking, showToast } = useApp();
  const [filter, setFilter] = useState('all');
  const [cancelId, setCancelId] = useState(null);

  const myBookings = bookings.filter(b => b.guestName === user?.name || b.guestName.includes(user?.name?.split(' ')[0]));
  const filtered = filter === 'all' ? myBookings : myBookings.filter(b => b.status === filter);

  const stats = {
    total: myBookings.length,
    confirmed: myBookings.filter(b => b.status === 'confirmed').length,
    pending: myBookings.filter(b => b.status === 'pending').length,
    spent: myBookings.filter(b => b.status !== 'cancelled').reduce((acc, b) => acc + b.totalAmount, 0),
  };

  const handleCancel = (id) => {
    updateBooking(id, { status: 'cancelled' });
    setCancelId(null);
    showToast('Бронирование отменено');
  };

  return (
    <div style={{ minHeight: '80vh', background: 'var(--cream)' }}>
      <div style={{ background: 'var(--black)', padding: '60px 0' }}>
        <div className="container">
          <p style={{ fontSize: 12, letterSpacing: 2, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 12 }}>Личный кабинет</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: 'white', marginBottom: 8 }}>
            Здравствуйте, {user?.name?.split(' ')[0]}!
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>Управление вашими бронированиями</p>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 24px' }}>
        {/* Stats */}
        <div className="grid-4" style={{ marginBottom: 48 }}>
          {[
            { label: 'Всего броней', value: stats.total, icon: '📋' },
            { label: 'Подтверждено', value: stats.confirmed, icon: '✅' },
            { label: 'Ожидают', value: stats.pending, icon: '⏳' },
            { label: 'Потрачено', value: stats.spent.toLocaleString() + ' сом', icon: '💳' },
          ].map(s => (
            <div key={s.label} style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '24px', boxShadow: 'var(--shadow)' }}>
              <span style={{ fontSize: 24, display: 'block', marginBottom: 12 }}>{s.icon}</span>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 400, marginBottom: 4 }}>{s.value}</p>
              <p style={{ fontSize: 12, color: 'var(--gray)', letterSpacing: 0.5 }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Bookings */}
        <div style={{ background: 'white', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow)' }}>
          <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--gray-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 400 }}>Мои бронирования</h2>
            <div style={{ display: 'flex', gap: 8 }}>
              {[['all', 'Все'], ['pending', 'Ожидают'], ['confirmed', 'Подтверждены'], ['completed', 'Завершены']].map(([val, label]) => (
                <button key={val} onClick={() => setFilter(val)} style={{
                  padding: '6px 14px', fontSize: 12, borderRadius: 20, cursor: 'pointer',
                  background: filter === val ? 'var(--gold)' : 'transparent',
                  color: filter === val ? 'white' : 'var(--gray)',
                  border: filter === val ? 'none' : '1px solid var(--gray-light)',
                  transition: 'var(--transition)',
                }}>{label}</button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState icon="🍽" title="Бронирований нет"
              text="Забронируйте столик в любимом ресторане"
              action={<Link to="/restaurants" className="btn btn-gold">Выбрать ресторан</Link>}
            />
          ) : (
            <div style={{ padding: '8px 0' }}>
              {filtered.map(b => (
                <div key={b.id} style={{
                  display: 'grid', gridTemplateColumns: '1fr auto auto',
                  gap: 16, padding: '20px 28px', borderBottom: '1px solid var(--gray-light)',
                  alignItems: 'center',
                }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                      <h3 style={{ fontWeight: 500, fontSize: 15 }}>{b.restaurantName}</h3>
                      <span className={`badge ${STATUS_BADGE[b.status]}`}>{STATUS_LABELS[b.status]}</span>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--gray)' }}>
                      📅 {b.date} в {b.time} · 👥 {b.guests} гостей · 💰 {b.totalAmount?.toLocaleString()} сом
                    </p>
                    {b.comment && <p style={{ fontSize: 12, color: 'var(--gray-mid)', marginTop: 4 }}>💬 {b.comment}</p>}
                  </div>
                  <Link to={`/restaurants/${b.restaurantId}`} style={{ fontSize: 12, color: 'var(--gold)', whiteSpace: 'nowrap' }}>Ресторан →</Link>
                  {b.status === 'pending' && (
                    <button onClick={() => setCancelId(b.id)} className="btn btn-ghost" style={{ fontSize: 12, padding: '6px 14px' }}>Отменить</button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {cancelId && (
        <ConfirmModal
          title="Отменить бронирование?"
          text="Это действие нельзя отменить. Вы уверены, что хотите отменить бронирование?"
          confirmLabel="Да, отменить"
          onConfirm={() => handleCancel(cancelId)}
          onCancel={() => setCancelId(null)}
        />
      )}
    </div>
  );
}
