import React, { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase.js';

export default function BetHistory({ uid }) {
  const [bets, setBets] = useState([]);
  useEffect(() => {
    const q = query(collection(db, 'bets'), where('userId', '==', uid));
    const unsub = onSnapshot(q, (snap) => {
      setBets(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [uid]);

  return (
    <div>
      <h3>My bets</h3>
      <ul className="list">
        {bets.map((b) => (
          <li key={b.id} className="card">
            <div className="card-row">
              <span>{b.marketName} @ {b.odds}</span>
              <span>{new Date(b.placedAt).toLocaleString()}</span>
            </div>
            <div>Stake {b.stake} → potential {b.potentialReturn} | Status: {b.status}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
