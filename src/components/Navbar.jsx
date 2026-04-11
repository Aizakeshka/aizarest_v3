import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(250,247,242,0.95)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--gray-light)',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 400, letterSpacing: 1 }}>Aiza</span>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--gold)', fontStyle: 'italic' }}>Rest</span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="desktop-nav">
          <NavLink to="/restaurants" style={({ isActive }) => ({
            fontSize: 13, letterSpacing: 0.8, textTransform: 'uppercase', fontWeight: 500,
            color: isActive ? 'var(--gold)' : 'var(--black)', transition: 'color 0.2s'
          })}>Рестораны</NavLink>
          {user && (
            <NavLink to="/dashboard" style={({ isActive }) => ({
              fontSize: 13, letterSpacing: 0.8, textTransform: 'uppercase', fontWeight: 500,
              color: isActive ? 'var(--gold)' : 'var(--black)', transition: 'color 0.2s'
            })}>Кабинет</NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" style={({ isActive }) => ({
              fontSize: 13, letterSpacing: 0.8, textTransform: 'uppercase', fontWeight: 500,
              color: isActive ? 'var(--gold)' : 'var(--black)', transition: 'color 0.2s'
            })}>Панель</NavLink>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {user ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setDropOpen(!dropOpen)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: 'transparent', border: '1px solid var(--gray-light)',
                  borderRadius: '40px', padding: '6px 16px 6px 6px', cursor: 'pointer',
                  transition: 'var(--transition)',
                }}
              >
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', background: 'var(--gold)',
                  color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 500,
                }}>
                  {user.avatar || user.name[0]}
                </div>
                <span style={{ fontSize: 13, fontWeight: 400 }}>{user.name.split(' ')[0]}</span>
                <span style={{ fontSize: 10, color: 'var(--gray)' }}>▼</span>
              </button>
              {dropOpen && (
                <div style={{
                  position: 'absolute', top: '110%', right: 0,
                  background: 'white', border: '1px solid var(--gray-light)',
                  borderRadius: 'var(--radius-md)', minWidth: 180, boxShadow: 'var(--shadow-lg)',
                  overflow: 'hidden', zIndex: 200,
                }}>
                  {[
                    { to: '/profile', label: 'Профиль' },
                    { to: '/dashboard', label: 'Мои брони' },
                    ...(isAdmin ? [{ to: '/admin', label: 'Панель управления' }] : []),
                  ].map(item => (
                    <Link key={item.to} to={item.to} onClick={() => setDropOpen(false)}
                      style={{
                        display: 'block', padding: '12px 20px', fontSize: 14,
                        color: 'var(--black)', transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => e.target.style.background = 'var(--cream)'}
                      onMouseLeave={e => e.target.style.background = 'transparent'}
                    >{item.label}</Link>
                  ))}
                  <div style={{ borderTop: '1px solid var(--gray-light)' }}>
                    <button onClick={handleLogout} style={{
                      width: '100%', padding: '12px 20px', fontSize: 14, textAlign: 'left',
                      color: 'var(--error)', background: 'transparent', cursor: 'pointer',
                      transition: 'background 0.15s',
                    }}
                      onMouseEnter={e => e.target.style.background = '#fdf2f1'}
                      onMouseLeave={e => e.target.style.background = 'transparent'}
                    >Выйти</button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost" style={{ padding: '8px 20px', fontSize: 12 }}>Войти</Link>
              <Link to="/register" className="btn btn-gold" style={{ padding: '8px 20px', fontSize: 12 }}>Регистрация</Link>
            </>
          )}

          {/* Burger */}
          <button
            className="burger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 8,
              display: 'none', flexDirection: 'column', gap: 5,
            }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'block', width: 22, height: 2,
                background: 'var(--black)', transition: 'var(--transition)',
              }} />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ borderTop: '1px solid var(--gray-light)', background: 'white', padding: '20px 24px 24px' }}>
          {[
            { to: '/restaurants', label: 'Рестораны' },
            ...(user ? [{ to: '/dashboard', label: 'Кабинет' }, { to: '/profile', label: 'Профиль' }] : []),
            ...(isAdmin ? [{ to: '/admin', label: 'Панель управления' }] : []),
          ].map(item => (
            <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}
              style={{ display: 'block', padding: '10px 0', fontSize: 15, borderBottom: '1px solid var(--gray-light)' }}
            >{item.label}</Link>
          ))}
          {user
            ? <button onClick={handleLogout} style={{ marginTop: 16, fontSize: 14, color: 'var(--error)', background: 'none', border: 'none', cursor: 'pointer' }}>Выйти</button>
            : <div style={{ marginTop: 16, display: 'flex', gap: 12 }}>
                <Link to="/login" className="btn btn-ghost" onClick={() => setMenuOpen(false)}>Войти</Link>
                <Link to="/register" className="btn btn-gold" onClick={() => setMenuOpen(false)}>Регистрация</Link>
              </div>
          }
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .burger-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
