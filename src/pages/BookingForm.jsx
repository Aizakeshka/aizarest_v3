import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

export default function BookingForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { restaurants, bookings, addBooking, updateBooking, showToast } = useApp();
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    restaurantId: '', guestName: user?.name || '', phone: user?.phone || '',
    date: '', time: '', guests: 2, comment: '', status: 'pending',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit && bookings?.length) {
      const b = bookings.find(b => b.id === Number(id));
      if (b) setForm({ ...b, restaurantId: String(b.restaurantId) });
    }
  }, [id, bookings]);

  const selectedRest = restaurants?.find(r => r.id === Number(form.restaurantId));
  const today = new Date().toISOString().split('T')[0];

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.restaurantId) e.restaurantId = 'Выберите ресторан';
    if (!form.guestName?.trim()) e.guestName = 'Введите имя';
    if (!form.phone?.trim()) e.phone = 'Введите телефон';
    if (!form.date) e.date = 'Выберите дату';
    if (!form.time) e.time = 'Выберите время';
    if (!form.guests || form.guests < 1) e.guests = 'Минимум 1 гость';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const payload = {
      ...form,
      restaurantId: Number(form.restaurantId),
      restaurantName: selectedRest?.name || '',
      guests: Number(form.guests),
      totalAmount: Number(form.guests) * (selectedRest?.pricePerDish || 350) * 3,
    };
    if (isEdit) {
      updateBooking(Number(id), payload);
      showToast('Бронирование обновлено!');
    } else {
      addBooking(payload);
      showToast('Бронирование создано!');
    }
    setLoading(false);
    // Admins go back to admin panel, regular users go to dashboard
    navigate(isAdmin ? '/admin' : '/dashboard');
  };

  return (
    <div style={{ minHeight: '80vh', background: 'var(--cream)' }}>
      <div style={{ background: 'var(--black)', padding: '60px 0' }}>
        <div className="container">
          <p style={{ fontSize: 12, letterSpacing: 2, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 12 }}>
            {isEdit ? 'Редактирование' : 'Новое бронирование'}
          </p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: 'white' }}>
            {isEdit ? 'Редактировать бронь' : 'Создать бронирование'}
          </h1>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 24px', maxWidth: 720 }}>
        <form onSubmit={handleSubmit}>
          <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '40px', boxShadow: 'var(--shadow)', marginBottom: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

              <div className="input-group">
                <label className="input-label">Ресторан *</label>
                <select className={`input-field ${errors.restaurantId ? 'error' : ''}`}
                  value={form.restaurantId} onChange={e => set('restaurantId', e.target.value)}>
                  <option value="">Выберите ресторан</option>
                  {restaurants.map(r => <option key={r.id} value={r.id}>{r.name} — {r.address}</option>)}
                </select>
                {errors.restaurantId && <p className="input-error">{errors.restaurantId}</p>}
              </div>

              {selectedRest && (
                <div style={{ background: 'var(--cream)', padding: '12px 16px', borderRadius: 'var(--radius)', fontSize: 13, color: 'var(--gray)' }}>
                  💰 Цена за блюдо: <strong style={{ color: 'var(--gold)' }}>{selectedRest.pricePerDish.toLocaleString()} сом</strong> · Вместимость: до {selectedRest.capacity} гостей
                </div>
              )}

              <div className="grid-2">
                <div className="input-group">
                  <label className="input-label">Имя гостя *</label>
                  <input className={`input-field ${errors.guestName ? 'error' : ''}`}
                    value={form.guestName} onChange={e => set('guestName', e.target.value)} placeholder="Айгуль Маматова" />
                  {errors.guestName && <p className="input-error">{errors.guestName}</p>}
                </div>
                <div className="input-group">
                  <label className="input-label">Телефон *</label>
                  <input className={`input-field ${errors.phone ? 'error' : ''}`}
                    value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+996 700 123 456" />
                  {errors.phone && <p className="input-error">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid-2">
                <div className="input-group">
                  <label className="input-label">Дата *</label>
                  <input type="date" className={`input-field ${errors.date ? 'error' : ''}`}
                    min={today} value={form.date} onChange={e => set('date', e.target.value)} />
                  {errors.date && <p className="input-error">{errors.date}</p>}
                </div>
                <div className="input-group">
                  <label className="input-label">Время *</label>
                  <select className={`input-field ${errors.time ? 'error' : ''}`}
                    value={form.time} onChange={e => set('time', e.target.value)}>
                    <option value="">Выберите время</option>
                    {['11:00','12:00','13:00','14:00','15:00','17:00','18:00','19:00','20:00','21:00'].map(t => <option key={t}>{t}</option>)}
                  </select>
                  {errors.time && <p className="input-error">{errors.time}</p>}
                </div>
              </div>

              <div className="grid-2">
                <div className="input-group">
                  <label className="input-label">Количество гостей *</label>
                  <input type="number" className={`input-field ${errors.guests ? 'error' : ''}`}
                    min={1} max={selectedRest?.capacity || 100}
                    value={form.guests} onChange={e => set('guests', e.target.value)} />
                  {errors.guests && <p className="input-error">{errors.guests}</p>}
                </div>
                {isEdit && (
                  <div className="input-group">
                    <label className="input-label">Статус</label>
                    <select className="input-field" value={form.status} onChange={e => set('status', e.target.value)}>
                      <option value="pending">Ожидает</option>
                      <option value="confirmed">Подтверждено</option>
                      <option value="completed">Завершено</option>
                      <option value="cancelled">Отменено</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="input-group">
                <label className="input-label">Пожелания</label>
                <textarea className="input-field" rows={3}
                  placeholder="Столик у окна, аллергия, особый повод..."
                  value={form.comment} onChange={e => set('comment', e.target.value)}
                  style={{ resize: 'vertical' }} />
              </div>

              {selectedRest && form.guests > 0 && (
                <div style={{ background: 'var(--cream)', padding: '20px', borderRadius: 'var(--radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: 12, color: 'var(--gray)', marginBottom: 4 }}>Ориентировочная сумма</p>
                    <p style={{ fontSize: 12, color: 'var(--gray)' }}>{form.guests} гостей × {selectedRest.pricePerDish.toLocaleString()} сом × ~3 блюда</p>
                  </div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--gold)' }}>
                    {(Number(form.guests) * selectedRest.pricePerDish * 3).toLocaleString()} сом
                  </p>
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Отмена</button>
            <button type="submit" className="btn btn-gold" disabled={loading}>
              {loading ? 'Сохранение...' : isEdit ? 'Сохранить' : 'Создать бронирование'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
