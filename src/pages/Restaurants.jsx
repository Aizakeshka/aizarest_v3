import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import RestaurantCard from '../components/RestaurantCard';
import { EmptyState } from '../components/UI';

const CUISINES = ['Все', 'Кыргызская кухня', 'Средиземноморская', 'Авторская кухня', 'Узбекская и кыргызская', 'Европейская', 'Кочевая кухня'];
const SORTS = [
  { value: 'rating', label: 'По рейтингу' },
  { value: 'price_asc', label: 'Дешевле' },
  { value: 'price_desc', label: 'Дороже' },
  { value: 'name', label: 'По алфавиту' },
];

export default function Restaurants() {
  const { restaurants } = useApp();
  const [search, setSearch] = useState('');
  const [cuisine, setCuisine] = useState('Все');
  const [sort, setSort] = useState('rating');

  const filtered = useMemo(() => {
    let list = [...restaurants];
    if (search) list = list.filter(r =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.address.toLowerCase().includes(search.toLowerCase())
    );
    if (cuisine !== 'Все') list = list.filter(r => r.cuisine === cuisine);
    switch (sort) {
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'price_asc': list.sort((a, b) => a.pricePerDish - b.pricePerDish); break;
      case 'price_desc': list.sort((a, b) => b.pricePerDish - a.pricePerDish); break;
      case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return list;
  }, [restaurants, search, cuisine, sort]);

  return (
    <div style={{ minHeight: '80vh' }}>
      {/* Header */}
      <div style={{ background: 'var(--black)', padding: '80px 0 60px' }}>
        <div className="container">
          <p style={{ fontSize: 12, letterSpacing: 2, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 16 }}>Кыргызстан</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, color: 'white', marginBottom: 8 }}>
            Рестораны
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>Найдено {filtered.length} из {restaurants.length} заведений</p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--gray-light)', position: 'sticky', top: 70, zIndex: 50 }}>
        <div className="container" style={{ padding: '16px 24px', display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <input
              className="input-field"
              placeholder="🔍  Поиск по названию или адресу..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ fontSize: 13 }}
            />
          </div>
          <select
            className="input-field"
            value={cuisine}
            onChange={e => setCuisine(e.target.value)}
            style={{ width: 'auto', minWidth: 180, fontSize: 13, cursor: 'pointer' }}
          >
            {CUISINES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select
            className="input-field"
            value={sort}
            onChange={e => setSort(e.target.value)}
            style={{ width: 'auto', minWidth: 150, fontSize: 13, cursor: 'pointer' }}
          >
            {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          {(search || cuisine !== 'Все') && (
            <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => { setSearch(''); setCuisine('Все'); }}>
              Сбросить
            </button>
          )}
        </div>
      </div>

      {/* List */}
      <div className="container" style={{ padding: '48px 24px' }}>
        {filtered.length === 0 ? (
          <EmptyState
            icon="🔍"
            title="Ничего не найдено"
            text="Попробуйте изменить параметры поиска"
            action={<button className="btn btn-ghost" onClick={() => { setSearch(''); setCuisine('Все'); }}>Сбросить фильтры</button>}
          />
        ) : (
          <div className="grid-3">
            {filtered.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
          </div>
        )}
      </div>
    </div>
  );
}
