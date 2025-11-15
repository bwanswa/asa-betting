import React, { useEffect, useState } from 'react';

export default function AgeGate({ children }) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('age_ok');
    if (saved === 'yes') setAllowed(true);
  }, []);

  if (allowed) return children;

  return (
    <div className="container">
      <div className="card">
        <h2>Welcome</h2>
        <p>This is a demo sports app with simulated credits — no real-money betting.</p>
        <p>Please confirm you are 18+ and agree to use this responsibly.</p>
        <button
          onClick={() => {
            localStorage.setItem('age_ok', 'yes');
            setAllowed(true);
          }}
        >
          I am 18+ and understand
        </button>
      </div>
    </div>
  );
}
