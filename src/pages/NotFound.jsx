import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--black)', textAlign: 'center', padding: '40px 24px',
    }}>
      <div>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(6rem, 20vw, 12rem)', fontWeight: 300, color: 'rgba(255,255,255,0.08)', lineHeight: 1, marginBottom: -20 }}>
          404
        </p>
        <div style={{ width: 80, height: 1, background: 'var(--gold)', margin: '0 auto 32px' }} />
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 300, color: 'white', marginBottom: 16 }}>
          Страница не найдена
        </h1>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', maxWidth: 400, margin: '0 auto 48px', lineHeight: 1.8 }}>
          Возможно, страница была удалена или вы перешли по неверной ссылке.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-gold">На главную</Link>
          <Link to="/restaurants" className="btn btn-outline">Рестораны</Link>
        </div>
      </div>
    </div>
  );
}
