import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { ConfirmModal, EmptyState } from '../components/UI';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const STATUS_LABELS = { confirmed: 'Подтверждено', pending: 'Ожидает', cancelled: 'Отменено', completed: 'Завершено' };
const STATUS_BADGE = { confirmed: 'badge-green', pending: 'badge-gold', cancelled: 'badge-red', completed: 'badge-gray' };
const ROLE_LABELS = { admin: 'Администратор', user: 'Пользователь' };

const TABS = ['Обзор', 'Рестораны', 'Бронирования', 'Пользователи'];

export default function AdminPanel() {
  const { restaurants, bookings, updateBooking, deleteBooking, deleteRestaurant, showToast } = useApp();
  const { getUsers, deleteUser, updateUserRole } = useAuth();
  const [tab, setTab] = useState('Обзор');
  const [deleteRestId, setDeleteRestId] = useState(null);
  const [deleteBookId, setDeleteBookId] = useState(null);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [bookSearch, setBookSearch] = useState('');
  const [bookStatus, setBookStatus] = useState('all');
  const [userSearch, setUserSearch] = useState('');
  const [userRole, setUserRole] = useState('all');

  const users = getUsers();

  const totalRevenue = bookings.filter(b => b.status !== 'cancelled').reduce((s, b) => s + b.totalAmount, 0);
  const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;
  const pendingCount = bookings.filter(b => b.status === 'pending').length;

  const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн'];
  const chartData = months.map((m, i) => ({
    name: m,
    брони: Math.floor(30 + i * 8 + Math.sin(i) * 10),
    выручка: Math.floor(120000 + i * 30000 + Math.cos(i) * 20000),
  }));

  const filteredBookings = bookings.filter(b => {
    const matchSearch = !bookSearch || b.restaurantName.toLowerCase().includes(bookSearch.toLowerCase()) || b.guestName.toLowerCase().includes(bookSearch.toLowerCase());
    const matchStatus = bookStatus === 'all' || b.status === bookStatus;
    return matchSearch && matchStatus;
  });

  const filteredUsers = users.filter(u => {
    const matchSearch = !userSearch || u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase());
    const matchRole = userRole === 'all' || u.role === userRole;
    return matchSearch && matchRole;
  });

  const handleDeleteRest = () => { deleteRestaurant(deleteRestId); setDeleteRestId(null); showToast('Ресторан удалён'); };
  const handleDeleteBook = () => { deleteBooking(deleteBookId); setDeleteBookId(null); showToast('Бронирование удалено'); };
  const handleDeleteUser = () => { deleteUser(deleteUserId); setDeleteUserId(null); showToast('Пользователь удалён'); };

  const handleStatusChange = (id, status) => { updateBooking(id, { status }); showToast('Статус обновлён'); };
  const handleRoleChange = (id, role) => { updateUserRole(id, role); showToast('Роль обновлена'); };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      {/* Header */}
      <div style={{ background: 'var(--black)', padding: '40px 0 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ fontSize: 12, letterSpacing: 2, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>Панель управления</p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 300, color: 'white' }}>Admin Panel</h1>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <Link to="/restaurants/create" className="btn btn-gold" style={{ fontSize: 12 }}>+ Добавить ресторан</Link>
              <Link to="/bookings/create" className="btn btn-outline" style={{ fontSize: 12 }}>+ Новая бронь</Link>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 0 }}>
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                padding: '12px 24px', fontSize: 13, fontWeight: 500, background: 'none',
                border: 'none', cursor: 'pointer', letterSpacing: 0.5,
                color: tab === t ? 'var(--gold)' : 'rgba(255,255,255,0.5)',
                borderBottom: tab === t ? '2px solid var(--gold)' : '2px solid transparent',
                transition: 'var(--transition)', marginBottom: -1,
              }}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 24px' }}>

        {/* OVERVIEW */}
        {tab === 'Обзор' && (
          <div className="fade-in">
            <div className="grid-4" style={{ marginBottom: 40 }}>
              {[
                { icon: '🏠', label: 'Ресторанов', value: restaurants.length, sub: 'активных' },
                { icon: '📋', label: 'Бронирований', value: bookings.length, sub: 'всего' },
                { icon: '✅', label: 'Подтверждено', value: confirmedCount, sub: 'броней' },
                { icon: '👥', label: 'Пользователей', value: users.length, sub: 'зарегистрировано' },
                { icon: '⏳', label: 'Ожидают', value: pendingCount, sub: 'обработки' },
                { icon: '💰', label: 'Выручка', value: (totalRevenue / 1000).toFixed(0) + 'K', sub: 'сом' },
              ].map(s => (
                <div key={s.label} style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '28px 24px', boxShadow: 'var(--shadow)' }}>
                  <span style={{ fontSize: 28, display: 'block', marginBottom: 12 }}>{s.icon}</span>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 400 }}>{s.value}</p>
                  <p style={{ fontSize: 12, color: 'var(--gray)', marginTop: 4 }}>{s.label} · {s.sub}</p>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 40 }}>
              <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '28px', boxShadow: 'var(--shadow)' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 400, marginBottom: 24 }}>Брони по месяцам</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={chartData}>
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip />
                    <Line type="monotone" dataKey="брони" stroke="#C9A84C" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '28px', boxShadow: 'var(--shadow)' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 400, marginBottom: 24 }}>Выручка (тыс. сом)</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip formatter={v => [(v/1000).toFixed(0) + 'K сом']} />
                    <Bar dataKey="выручка" fill="#C9A84C" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow)' }}>
              <div style={{ padding: '20px 28px', borderBottom: '1px solid var(--gray-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 400 }}>Последние бронирования</h3>
                <button onClick={() => setTab('Бронирования')} style={{ fontSize: 12, color: 'var(--gold)', background: 'none', border: 'none', cursor: 'pointer' }}>Все →</button>
              </div>
              <div className="table-wrapper">
                <table>
                  <thead><tr><th>Гость</th><th>Ресторан</th><th>Дата</th><th>Статус</th><th>Сумма</th></tr></thead>
                  <tbody>
                    {bookings.slice(0, 6).map(b => (
                      <tr key={b.id}>
                        <td style={{ fontWeight: 400 }}>{b.guestName}</td>
                        <td style={{ color: 'var(--gray)', fontSize: 13 }}>{b.restaurantName}</td>
                        <td style={{ color: 'var(--gray)', fontSize: 13 }}>{b.date} {b.time}</td>
                        <td><span className={`badge ${STATUS_BADGE[b.status]}`}>{STATUS_LABELS[b.status]}</span></td>
                        <td style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--gold)' }}>{b.totalAmount?.toLocaleString()} сом</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* RESTAURANTS */}
        {tab === 'Рестораны' && (
          <div className="fade-in">
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
              <Link to="/restaurants/create" className="btn btn-gold" style={{ fontSize: 12 }}>+ Добавить ресторан</Link>
            </div>
            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow)' }}>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Ресторан</th><th>Кухня</th><th>Адрес</th><th>Цена от</th><th>Рейтинг</th><th>Брони</th><th>Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {restaurants.map(r => (
                      <tr key={r.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <img src={r.image} alt="" style={{ width: 44, height: 44, borderRadius: 4, objectFit: 'cover' }} />
                            <span style={{ fontWeight: 500 }}>{r.name}</span>
                          </div>
                        </td>
                        <td style={{ color: 'var(--gray)', fontSize: 13 }}>{r.cuisine}</td>
                        <td style={{ color: 'var(--gray)', fontSize: 12, maxWidth: 160 }}>{r.address}</td>
                        <td style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}>
                          {r.menu && r.menu.length
                            ? Math.min(...r.menu.map(m => m.price || r.pricePerDish)).toLocaleString()
                            : r.pricePerDish?.toLocaleString()} сом
                        </td>
                        <td>⭐ {r.rating}</td>
                        <td style={{ color: 'var(--gray)' }}>{r.bookings || bookings.filter(b => b.restaurantId === r.id).length}</td>
                        <td>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <Link to={`/restaurants/${r.id}/edit`} className="btn btn-ghost" style={{ fontSize: 11, padding: '5px 12px' }}>Ред.</Link>
                            <button onClick={() => setDeleteRestId(r.id)} className="btn btn-danger" style={{ fontSize: 11, padding: '5px 12px' }}>Удал.</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* BOOKINGS */}
        {tab === 'Бронирования' && (
          <div className="fade-in">
            <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
              <input className="input-field" placeholder="🔍 Поиск по гостю или ресторану..."
                value={bookSearch} onChange={e => setBookSearch(e.target.value)}
                style={{ flex: 1, minWidth: 220, fontSize: 13 }} />
              <select className="input-field" value={bookStatus} onChange={e => setBookStatus(e.target.value)}
                style={{ width: 'auto', minWidth: 160, fontSize: 13, cursor: 'pointer' }}>
                <option value="all">Все статусы</option>
                <option value="pending">Ожидает</option>
                <option value="confirmed">Подтверждено</option>
                <option value="completed">Завершено</option>
                <option value="cancelled">Отменено</option>
              </select>
              <Link to="/bookings/create" className="btn btn-gold" style={{ fontSize: 12 }}>+ Новая бронь</Link>
            </div>
            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow)' }}>
              {filteredBookings.length === 0
                ? <EmptyState icon="📋" title="Бронирований не найдено" />
                : <div className="table-wrapper">
                    <table>
                      <thead>
                        <tr><th>Гость</th><th>Ресторан</th><th>Дата / Время</th><th>Гостей</th><th>Статус</th><th>Сумма</th><th>Действия</th></tr>
                      </thead>
                      <tbody>
                        {filteredBookings.map(b => (
                          <tr key={b.id}>
                            <td>
                              <p style={{ fontWeight: 500, marginBottom: 2 }}>{b.guestName}</p>
                              <p style={{ fontSize: 12, color: 'var(--gray)' }}>{b.phone}</p>
                            </td>
                            <td style={{ fontSize: 13 }}>{b.restaurantName}</td>
                            <td style={{ fontSize: 13, color: 'var(--gray)' }}>{b.date}<br />{b.time}</td>
                            <td style={{ textAlign: 'center' }}>{b.guests}</td>
                            <td>
                              <select value={b.status}
                                onChange={e => handleStatusChange(b.id, e.target.value)}
                                style={{ border: 'none', background: 'transparent', fontSize: 12, cursor: 'pointer', color: 'inherit', fontFamily: 'var(--font-body)' }}>
                                <option value="pending">Ожидает</option>
                                <option value="confirmed">Подтверждено</option>
                                <option value="completed">Завершено</option>
                                <option value="cancelled">Отменено</option>
                              </select>
                            </td>
                            <td style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}>{b.totalAmount?.toLocaleString()} сом</td>
                            <td>
                              <div style={{ display: 'flex', gap: 6 }}>
                                <Link to={`/bookings/${b.id}/edit`} className="btn btn-ghost" style={{ fontSize: 11, padding: '4px 10px' }}>Ред.</Link>
                                <button onClick={() => setDeleteBookId(b.id)} className="btn btn-danger" style={{ fontSize: 11, padding: '4px 10px' }}>Уд.</button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
              }
            </div>
          </div>
        )}

        {/* USERS */}
        {tab === 'Пользователи' && (
          <div className="fade-in">
            <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
              <input className="input-field" placeholder="🔍 Поиск по имени или email..."
                value={userSearch} onChange={e => setUserSearch(e.target.value)}
                style={{ flex: 1, minWidth: 220, fontSize: 13 }} />
              <select className="input-field" value={userRole} onChange={e => setUserRole(e.target.value)}
                style={{ width: 'auto', minWidth: 180, fontSize: 13, cursor: 'pointer' }}>
                <option value="all">Все роли</option>
                <option value="admin">Администраторы</option>
                <option value="user">Пользователи</option>
              </select>
            </div>

            {/* Summary cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
              {[
                { label: 'Всего', value: users.length, icon: '👥' },
                { label: 'Администраторов', value: users.filter(u => u.role === 'admin').length, icon: '🛡️' },
                { label: 'Пользователей', value: users.filter(u => u.role === 'user').length, icon: '👤' },
              ].map(s => (
                <div key={s.label} style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '20px 24px', boxShadow: 'var(--shadow)', display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span style={{ fontSize: 28 }}>{s.icon}</span>
                  <div>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem' }}>{s.value}</p>
                    <p style={{ fontSize: 12, color: 'var(--gray)' }}>{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow)' }}>
              {filteredUsers.length === 0
                ? <EmptyState icon="👥" title="Пользователи не найдены" />
                : <div className="table-wrapper">
                    <table>
                      <thead>
                        <tr><th>Пользователь</th><th>Email</th><th>Телефон</th><th>Дата регистрации</th><th>Роль</th><th>Действия</th></tr>
                      </thead>
                      <tbody>
                        {filteredUsers.map(u => (
                          <tr key={u.id}>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <div style={{
                                  width: 36, height: 36, borderRadius: '50%',
                                  background: u.role === 'admin' ? 'var(--gold)' : 'var(--cream)',
                                  color: u.role === 'admin' ? 'var(--black)' : 'var(--gray)',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  fontFamily: 'var(--font-display)', fontSize: '1rem', flexShrink: 0,
                                }}>
                                  {u.avatar || u.name[0].toUpperCase()}
                                </div>
                                <span style={{ fontWeight: 500 }}>{u.name}</span>
                              </div>
                            </td>
                            <td style={{ fontSize: 13, color: 'var(--gray)' }}>{u.email}</td>
                            <td style={{ fontSize: 13, color: 'var(--gray)' }}>{u.phone || '—'}</td>
                            <td style={{ fontSize: 13, color: 'var(--gray)' }}>{u.joined || '—'}</td>
                            <td>
                              <select value={u.role}
                                onChange={e => handleRoleChange(u.id, e.target.value)}
                                style={{
                                  border: '1px solid var(--gray-light)', background: 'var(--cream)',
                                  borderRadius: 'var(--radius)', padding: '4px 10px',
                                  fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font-body)',
                                  color: u.role === 'admin' ? 'var(--gold)' : 'var(--text)',
                                }}>
                                <option value="user">Пользователь</option>
                                <option value="admin">Администратор</option>
                              </select>
                            </td>
                            <td>
                              <button
                                onClick={() => setDeleteUserId(u.id)}
                                className="btn btn-danger"
                                style={{ fontSize: 11, padding: '4px 10px' }}
                                disabled={u.email === 'admin@aizarest.kg'}
                                title={u.email === 'admin@aizarest.kg' ? 'Нельзя удалить основного администратора' : ''}
                              >
                                Удал.
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
              }
            </div>
          </div>
        )}
      </div>

      {deleteRestId && (
        <ConfirmModal
          title="Удалить ресторан?"
          text="Все связанные бронирования также будут удалены. Это действие необратимо."
          onConfirm={handleDeleteRest}
          onCancel={() => setDeleteRestId(null)}
        />
      )}
      {deleteBookId && (
        <ConfirmModal
          title="Удалить бронирование?"
          text="Это действие необратимо."
          onConfirm={handleDeleteBook}
          onCancel={() => setDeleteBookId(null)}
        />
      )}
      {deleteUserId && (
        <ConfirmModal
          title="Удалить пользователя?"
          text="Аккаунт будет удалён без возможности восстановления."
          onConfirm={handleDeleteUser}
          onCancel={() => setDeleteUserId(null)}
        />
      )}

      <style>{`
        @media(max-width:768px){
          div[style*="gridTemplateColumns: '1fr 1fr'"]{grid-template-columns:1fr!important;}
          div[style*="repeat(3, 1fr)"]{grid-template-columns:1fr!important;}
        }
      `}</style>
    </div>
  );
}
