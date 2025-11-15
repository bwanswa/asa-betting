import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Balance from './components/Balance.jsx';
import BetHistory from './components/BetHistory.jsx';
import PlaceBetForm from './components/PlaceBetForm.jsx';
import { fixtures } from './data/fixtures.js';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase.js';

// ✅ Safe placeholders so build doesn’t fail if files are missing
const AgeGate = ({ children }) => <>{children}</>;
const AuthGate = ({ children }) => <>{children}</>;

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <BrowserRouter>
      <AgeGate>
        <AuthGate>
          <header className="header">
            <nav className="nav">
              <Link to="/">Home</Link>
              <Link to="/sports">Sports</Link>
              <Link to="/my-bets">My Bets</Link>
            </nav>
            {user && <Balance uid={user.uid} />}
          </header>

          <main className="container">
            <Routes>
              <Route
                path="/"
                element={
                  <div>
                    <h2>ASA1 Demo Sports App</h2>
                    <p>Simulated credits only. No real money or payments.</p>
                    <p>Sign in to start, browse fixtures, and place demo bets.</p>
                  </div>
                }
              />
              <Route
                path="/sports"
                element={
                  <div>
                    <h3>Fixtures</h3>
                    <ul className="list">
                      {fixtures.map((f) => (
                        <li key={f.id} className="card">
                          <div className="card-row">
                            <strong>{f.sport}</strong>
                            <span>{new Date(f.startTime).toLocaleString()}</span>
                          </div>
                          <div>{f.teams}</div>
                        </li>
                      ))}
                    </ul>
                    {user ? (
                      <PlaceBetForm user={user} />
                    ) : (
                      <p>Sign in required to place bets.</p>
                    )}
                  </div>
                }
              />
              <Route
                path="/my-bets"
                element={
                  user ? (
                    <BetHistory uid={user.uid} />
                  ) : (
                    <p>Sign in required.</p>
                  )
                }
              />
            </Routes>
          </main>
        </AuthGate>
      </AgeGate>
    </BrowserRouter>
  );
}
