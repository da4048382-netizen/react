import React, { useState } from 'react';
import './App.css';
import Dashboard from './Dashboard';
import Login from './Login';
import Lectura from './Lectura';
import Footer from './components/Footer.jsx';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [view, setView] = useState('dashboard'); // 'dashboard' | 'lectura'

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  return (
    <div className="app">
      {!isAuthenticated ? (
        <Login onLogin={handleLogin} />
      ) : (
        <>
          <header className="app-header">
            <h1>Librería Online</h1>
            <div>
              <button
                className="logout-btn"
                onClick={() => setIsAuthenticated(false)}
              >
                Cerrar Sesión
              </button>
            </div>
          </header>
          <nav style={{ display: 'flex', gap: '12px', padding: '10px 20px' }}>
            <button onClick={() => setView('dashboard')}>Catálogo</button>
            <button onClick={() => setView('lectura')}>Importancia de la Lectura</button>
          </nav>
          <main>
            {view === 'dashboard' ? <Dashboard /> : <Lectura />}
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;