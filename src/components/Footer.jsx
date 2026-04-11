import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--black)',
      color: 'var(--white)',
      padding: '60px 0 32px',
      marginTop: 'auto',
    }}>
      <div className="container">
        <div className="grid-3" style={{ marginBottom: 48 }}>
          <div>
            <div style={{ marginBottom: 20 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 300 }}>Aiza</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--gold)', fontStyle: 'italic' }}>Rest</span>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, maxWidth: 260 }}>
              Лучшие рестораны Кыргызстана. Бронирование онлайн — быстро и удобно.
            </p>
          </div>
          <div>
            <p style={{ fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 20 }}>Навигация</p>
            {[
              { to: '/', label: 'Главная' },
              { to: '/restaurants', label: 'Рестораны' },
              { to: '/dashboard', label: 'Мои брони' },
              { to: '/profile', label: 'Профиль' },
            ].map(l => (
              <Link key={l.to} to={l.to} style={{ display: 'block', fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 10, transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'white'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
              >{l.label}</Link>
            ))}
          </div>
          <div>
            <p style={{ fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 20 }}>Контакты</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 10 }}>📍 ул. Чуй, 114, Бишкек, КР</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 10 }}>📞 +996 312 44-00-00</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 10 }}>✉️ info@aizarest.kg</p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>© 2025 AizaRest. Все права защищены.</p>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>Бишкек, Кыргызская Республика 🇰🇬</p>
        </div>
      </div>
    </footer>
  );
}
