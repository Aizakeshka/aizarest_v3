import { Link } from 'react-router-dom';
import { StarRating } from './UI';

export default function RestaurantCard({ restaurant }) {
  const { id, name, cuisine, address, rating, pricePerDish, image, tags, capacity } = restaurant;

  return (
    <Link to={`/restaurants/${id}`} style={{ textDecoration: 'none' }}>
      <div className="card fade-in" style={{ cursor: 'pointer', height: '100%' }}>
        <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
          <img
            src={image}
            alt={name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
          />
          <div style={{
            position: 'absolute', top: 12, right: 12,
            background: 'var(--gold)', color: 'white',
            padding: '4px 12px', borderRadius: 20,
            fontSize: 12, fontWeight: 500, letterSpacing: 0.5,
          }}>
            {pricePerDish.toLocaleString()} сом / блюдо
          </div>
        </div>
        <div style={{ padding: '20px 24px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 400 }}>{name}</h3>
          </div>
          <p style={{ fontSize: 12, color: 'var(--gold)', letterSpacing: 0.5, marginBottom: 8 }}>{cuisine}</p>
          <div style={{ marginBottom: 10 }}><StarRating rating={rating} /></div>
          <p style={{ fontSize: 13, color: 'var(--gray)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span>📍</span> {address}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {tags?.slice(0, 3).map(tag => (
              <span key={tag} className="badge badge-gold" style={{ fontSize: 10 }}>{tag}</span>
            ))}
          </div>
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--gray-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: 'var(--gray)' }}>👥 до {capacity} гостей</span>
            <span style={{ fontSize: 12, color: 'var(--gold)', fontWeight: 500, letterSpacing: 0.5 }}>Подробнее →</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
