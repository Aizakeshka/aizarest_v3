import { useApp } from '../context/AppContext';

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className={`toast toast-${toast.type}`}>
      <span>{toast.type === 'success' ? '✓' : '✕'}</span>
      {toast.message}
    </div>
  );
}

export function ConfirmModal({ title, text, onConfirm, onCancel, confirmLabel = 'Удалить', danger = true }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2 className="modal-title">{title}</h2>
        <p className="modal-text">{text}</p>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onCancel}>Отмена</button>
          <button className={`btn ${danger ? 'btn-danger' : 'btn-gold'}`} onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

export function LoadingSpinner({ text = 'Загрузка...' }) {
  return (
    <div className="loading-wrapper">
      <div className="spinner" />
      <p className="loading-text">{text}</p>
    </div>
  );
}

export function EmptyState({ icon = '🍽', title = 'Ничего не найдено', text = '', action }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <p className="empty-title">{title}</p>
      {text && <p className="empty-text">{text}</p>}
      {action}
    </div>
  );
}

export function StarRating({ rating }) {
  return (
    <span>
      {[1,2,3,4,5].map(i => (
        <span key={i} className="star">{i <= Math.round(rating) ? '★' : '☆'}</span>
      ))}
      <span style={{ marginLeft: 6, fontSize: 13, color: 'var(--gray)' }}>{rating}</span>
    </span>
  );
}
