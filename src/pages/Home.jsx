import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import RestaurantCard from '../components/RestaurantCard';
import { StarRating } from '../components/UI';

export default function Home() {
  const { restaurants } = useApp();
  const top = [...restaurants].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: '92vh', display: 'flex', alignItems: 'center',
        background: 'var(--black)', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.35,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 100%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px 24px' }}>
          <p style={{
            fontSize: 12, letterSpacing: 3, textTransform: 'uppercase',
            color: 'var(--gold)', marginBottom: 24, fontWeight: 500,
          }}>Кыргызстан • Гастрономия • Культура</p>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: 300, color: 'white', lineHeight: 1.1, maxWidth: 760, marginBottom: 24,
          }}>
            Откройте лучшие<br />
            <span style={{ fontStyle: 'italic', color: 'var(--gold)' }}>рестораны</span> страны
          </h1>
          <div style={{ width: 80, height: 1, background: 'var(--gold)', marginBottom: 28 }} />
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)', maxWidth: 520, marginBottom: 48, lineHeight: 1.8 }}>
            AizaRest — платформа бронирования столиков в лучших ресторанах Бишкека, Оша и всего Кыргызстана. Онлайн, быстро, без очередей.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/restaurants" className="btn btn-gold" style={{ fontSize: 13 }}>Выбрать ресторан</Link>
            <Link to="/register" className="btn btn-outline" style={{ fontSize: 13 }}>Присоединиться</Link>
          </div>

          <div style={{ display: 'flex', gap: 48, marginTop: 64, flexWrap: 'wrap' }}>
            {[
              { num: restaurants.length, label: 'Ресторанов' },
              { num: '1200+', label: 'Бронирований' },
              { num: '4.7', label: 'Средний рейтинг' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', color: 'var(--gold)', fontWeight: 400 }}>{s.num}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.5, textTransform: 'uppercase' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '100px 0', background: 'var(--white)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <p style={{ fontSize: 12, letterSpacing: 2, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 16 }}>Просто и удобно</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300 }}>Как это работает</h2>
          </div>
          <div className="grid-3">
            {[
              { step: '01', icon: '🔍', title: 'Выберите ресторан', desc: 'Изучите меню, фото, отзывы и цены. Найдите идеальное место для любого события.' },
              { step: '02', icon: '📅', title: 'Забронируйте столик', desc: 'Укажите дату, время и количество гостей. Подтверждение приходит мгновенно.' },
              { step: '03', icon: '✨', title: 'Наслаждайтесь', desc: 'Приходите в ресторан — ваш столик уже ждёт. Никаких очередей.' },
            ].map(item => (
              <div key={item.step} style={{ textAlign: 'center', padding: '40px 32px' }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: '4rem', color: 'var(--gray-light)',
                  fontWeight: 300, lineHeight: 1, marginBottom: 16,
                }}>{item.step}</div>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 400, marginBottom: 12 }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--gray)', lineHeight: 1.8 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Restaurants */}
      <section style={{ padding: '100px 0', background: 'var(--cream)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ fontSize: 12, letterSpacing: 2, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 12 }}>Рекомендуем</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300 }}>Лучшие рестораны</h2>
            </div>
            <Link to="/restaurants" className="btn btn-outline" style={{ fontSize: 12 }}>Все рестораны</Link>
          </div>
          <div className="grid-3">
            {top.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--black)', padding: '100px 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
          <p style={{ fontSize: 12, letterSpacing: 2, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 20 }}>Начните сейчас</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 300, color: 'white', marginBottom: 20 }}>
            Зарегистрируйтесь и получите<br />
            <span style={{ fontStyle: 'italic', color: 'var(--gold)' }}>первую бронь бесплатно</span>
          </h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginBottom: 40, lineHeight: 1.8 }}>
            Присоединяйтесь к тысячам гостей, которые доверяют AizaRest для особых вечеров и деловых встреч.
          </p>
          <Link to="/register" className="btn btn-gold" style={{ fontSize: 13 }}>Создать аккаунт</Link>
        </div>
      </section>
    </div>
  );
}
