import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { StarRating, LoadingSpinner } from '../components/UI';

export default function RestaurantDetail() {
  const { id } = useParams();
  const { restaurants, addBooking, showToast } = useApp();
  const { user } = useAuth();
  const navigate = useNavigate();

  const restaurant = restaurants.find(r => r.id === Number(id));
  const [form, setForm] = useState({ date: '', time: '', guests: 2, phone: user?.phone || '', comment: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);
  const [activeTab, setActiveTab] = useState('menu');

  if (!restaurant) return (
    <div className="container" style={{ padding: '100px 24px', textAlign: 'center' }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: 16 }}>Ресторан не найден</h2>
      <Link to="/restaurants" className="btn btn-gold">Все рестораны</Link>
    </div>
  );

  const { name, cuisine, address, phone, rating, pricePerDish, image, gallery, description, workHours, tags, capacity, menu } = restaurant;

  const validate = () => {
    const e = {};
    if (!form.date) e.date = 'Выберите дату';
    else if (new Date(form.date) < new Date()) e.date = 'Дата должна быть в будущем';
    if (!form.time) e.time = 'Выберите время';
    if (!form.phone) e.phone = 'Укажите номер';
    else if (!/^\+996\s?\d{3}\s?\d{3}\s?\d{3}$/.test(form.phone.replace(/\s+/g, ' ').trim())) e.phone = 'Формат: +996 XXX XXX XXX';
    if (form.guests < 1 || form.guests > capacity) e.guests = `От 1 до ${capacity} гостей`;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!user) { navigate('/login'); return; }
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    addBooking({
      restaurantId: restaurant.id,
      restaurantName: name,
      guestName: user.name,
      ...form,
      guests: Number(form.guests),
      totalAmount: Number(form.guests) * pricePerDish * 3,
    });
    setBooked(true);
    showToast('Бронирование успешно создано!');
    setLoading(false);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div>
      {/* Hero Image */}
      <div style={{ height: 420, position: 'relative', overflow: 'hidden' }}>
        <img src={image} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.7))' }} />
        <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0 }}>
          <div className="container">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              {tags?.map(t => <span key={t} className="badge badge-gold" style={{ fontSize: 11 }}>{t}</span>)}
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 300, color: 'white', marginBottom: 8 }}>{name}</h1>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
              <StarRating rating={rating} />
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>📍 {address}</span>
              <span style={{ fontSize: 13, color: 'var(--gold)', fontWeight: 500 }}>{pricePerDish.toLocaleString()} сом / блюдо</span>
            </div>
          </div>
        </div>
        <Link to="/restaurants" style={{
          position: 'absolute', top: 20, left: 24,
          background: 'rgba(0,0,0,0.5)', color: 'white', padding: '8px 16px',
          borderRadius: 20, fontSize: 13, backdropFilter: 'blur(8px)',
        }}>← Назад</Link>
      </div>

      <div className="container" style={{ padding: '60px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 48, alignItems: 'start' }}>

          {/* Left */}
          <div>
            <div style={{ display: 'flex', gap: 0, marginBottom: 40, borderBottom: '1px solid var(--gray-light)' }}>
              {['menu', 'info', 'gallery'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '12px 24px', fontSize: 13, fontWeight: 500, letterSpacing: 0.5,
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: activeTab === tab ? 'var(--gold)' : 'var(--gray)',
                  borderBottom: activeTab === tab ? '2px solid var(--gold)' : '2px solid transparent',
                  transition: 'var(--transition)', marginBottom: -1,
                }}>
                  {tab === 'menu' ? 'Меню' : tab === 'info' ? 'О ресторане' : 'Фотогалерея'}
                </button>
              ))}
            </div>

            {activeTab === 'menu' && (
              <div className="fade-in">
                <div style={{ background: 'var(--cream)', padding: '14px 20px', borderRadius: 'var(--radius-md)', marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ fontSize: 13, color: 'var(--gray)' }}>Позиций в меню: {menu?.length || 0}</p>
                  <p style={{ fontSize: 13, color: 'var(--gray)' }}>Средняя цена: <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--gold)' }}>{menu && menu.length ? Math.round(menu.reduce((s, m) => s + (m.price || pricePerDish), 0) / menu.length).toLocaleString() : pricePerDish.toLocaleString()} сом</span></p>
                </div>
                {menu?.map((item, i) => (
                  <div key={i} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '20px 0', borderBottom: i < menu.length - 1 ? '1px solid var(--gray-light)' : 'none',
                  }}>
                    <div>
                      <p style={{ fontWeight: 500, marginBottom: 4 }}>{item.name}</p>
                      <p style={{ fontSize: 13, color: 'var(--gray)' }}>{item.desc}</p>
                    </div>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--gold)', whiteSpace: 'nowrap', marginLeft: 20 }}>
                      {(item.price || pricePerDish).toLocaleString()} сом
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'info' && (
              <div className="fade-in">
                <p style={{ fontSize: 15, color: 'var(--gray)', lineHeight: 1.9, marginBottom: 32 }}>{description}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  {[
                    { icon: '📞', label: 'Телефон', value: phone },
                    { icon: '🕐', label: 'Часы работы', value: workHours },
                    { icon: '📍', label: 'Адрес', value: address },
                    { icon: '👥', label: 'Вместимость', value: `до ${capacity} гостей` },
                  ].map(item => (
                    <div key={item.label} style={{ background: 'var(--cream)', padding: '20px', borderRadius: 'var(--radius-md)' }}>
                      <p style={{ fontSize: 18, marginBottom: 8 }}>{item.icon}</p>
                      <p style={{ fontSize: 11, color: 'var(--gray)', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 6 }}>{item.label}</p>
                      <p style={{ fontSize: 14 }}>{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'gallery' && (
              <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[image, ...(gallery || [])].map((src, i) => (
                  <div key={i} style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', height: 200 }}>
                    <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Booking Form */}
          <div>
            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '32px', boxShadow: 'var(--shadow-lg)', position: 'sticky', top: 100 }}>
              {booked ? (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: 12 }}>Бронь создана!</h3>
                  <p style={{ fontSize: 14, color: 'var(--gray)', marginBottom: 24 }}>Мы свяжемся с вами для подтверждения</p>
                  <Link to="/dashboard" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }}>Мои брони</Link>
                </div>
              ) : (
                <>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: 4 }}>Забронировать стол</h3>
                  <p style={{ fontSize: 13, color: 'var(--gold)', marginBottom: 24 }}>{cuisine}</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="input-group">
                      <label className="input-label">Дата</label>
                      <input type="date" className={`input-field ${errors.date ? 'error' : ''}`}
                        min={today} value={form.date}
                        onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
                      {errors.date && <p className="input-error">{errors.date}</p>}
                    </div>

                    <div className="input-group">
                      <label className="input-label">Время</label>
                      <select className={`input-field ${errors.time ? 'error' : ''}`}
                        value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))}>
                        <option value="">Выберите время</option>
                        {['11:00','12:00','13:00','14:00','15:00','17:00','18:00','19:00','20:00','21:00'].map(t => <option key={t}>{t}</option>)}
                      </select>
                      {errors.time && <p className="input-error">{errors.time}</p>}
                    </div>

                    <div className="input-group">
                      <label className="input-label">Количество гостей</label>
                      <input type="number" className={`input-field ${errors.guests ? 'error' : ''}`}
                        min={1} max={capacity} value={form.guests}
                        onChange={e => setForm(p => ({ ...p, guests: e.target.value }))} />
                      {errors.guests && <p className="input-error">{errors.guests}</p>}
                    </div>

                    <div className="input-group">
                      <label className="input-label">Телефон</label>
                      <input type="tel" className={`input-field ${errors.phone ? 'error' : ''}`}
                        placeholder="+996 700 123 456"
                        value={form.phone}
                        onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
                      {errors.phone && <p className="input-error">{errors.phone}</p>}
                    </div>

                    <div className="input-group">
                      <label className="input-label">Пожелания (необязательно)</label>
                      <textarea className="input-field" rows={3}
                        placeholder="Столик у окна, день рождения..."
                        value={form.comment}
                        onChange={e => setForm(p => ({ ...p, comment: e.target.value }))}
                        style={{ resize: 'vertical' }} />
                    </div>

                    <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius)', marginTop: 4 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--gray)', marginBottom: 6 }}>
                        <span>Цена за блюдо</span>
                        <span>{pricePerDish.toLocaleString()} сом</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--gray)', marginBottom: 12 }}>
                        <span>Гостей</span>
                        <span>{form.guests} чел.</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                        <span>Примерно</span>
                        <span style={{ color: 'var(--gold)' }}>{(Number(form.guests) * pricePerDish * 3).toLocaleString()} сом</span>
                      </div>
                    </div>

                    <button className="btn btn-gold" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
                      onClick={handleSubmit} disabled={loading}>
                      {loading ? '...' : user ? 'Забронировать' : 'Войдите для брони'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .container > div > div:last-child { position: static !important; }
          .container > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
