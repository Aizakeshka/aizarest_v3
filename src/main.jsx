import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Clear stale localStorage data on app version change
const APP_VERSION = 'v3';
if (localStorage.getItem('aizarest_version') !== APP_VERSION) {
  const keysToKeep = ['aizarest_user', 'aizarest_registered_users'];
  Object.keys(localStorage)
    .filter(k => !keysToKeep.includes(k))
    .forEach(k => localStorage.removeItem(k));
  localStorage.setItem('aizarest_version', APP_VERSION);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
