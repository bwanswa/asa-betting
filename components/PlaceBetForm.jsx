import React, { useState } from 'react';
import { db } from '../firebase.js';
import { collection, addDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { fixtures } from '../data/fixtures.js';

export default function PlaceBetForm({ user }) {
  const [selection, setSelection] = useState(null);
  const [stake, setStake] = useState(50);
  const [status, setStatus] = useState('');

  const handlePlaceBet = async () => {
    setStatus('');
    if (!selection) return setStatus('Select a market.');
    if (stake <= 0) return setStatus('Stake must be positive.');

    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    const balance = userSnap.data()?.balance ?? 0;
    if (stake > balance) return setStatus('Insufficient credits.');

    const potentialReturn = Number((stake * selection.odds).toFixed(2));
    const bet = {
      userId: user.uid,
      fixtureId: selection.fixtureId,
      marketId: selection.id,
      marketName: selection.name,
      odds: selection.odds,
      stake,
      potentialReturn,
      status: 'open',
      placedAt: Date.now()
    };

    await addDoc(collection(db, 'bets'), bet);
    await updateDoc(userRef, { balance: balance - stake });
    setStatus('Bet placed! (demo credits)');
  };

  return (
    <div className="card">
      <h4>Place bet (demo credits)</h4>

      <label>Fixture & market</label>
      <select
        value={selection?.id || ''}
        onChange={(e) => {
          const [fixtureId, marketId] = e.target.value.split('|');
          const fixture = fixtures.find((f) => f.id === fixtureId);
          const market = fixture?.markets.find((m) => m.id === marketId);
          if (fixture && market) setSelection({ ...market, fixtureId, teams: fixture.teams });
        }}
      >
        <option value="">Select a fixture & market</option>
        {fixtures.map((f) =>
          f.markets.map((m) => (
            <option key={`${f.id}|${m.id}`} value={`${f.id}|${m.id}`}>
              {f.sport}: {f.teams} — {m.name} @ {m.odds}
            </option>
          ))
        )}
      </select>

      <div style={{ marginTop: 8 }}>
        <label>Stake (credits): </label>
        <input
          type="number"
          min="1"
          value={stake}
          onChange={(e) => setStake(parseInt(e.target.value || '0', 10))}
        />
      </div>

      <button style={{ marginTop: 12 }} onClick={handlePlaceBet}>Place bet</button>
      {status && <p>{status}</p>}
      {selection && (
        <p>
          Selection: {selection.name} in {selection.teams} @ {selection.odds} |
          Potential return: {Number((stake * selection.odds).toFixed(2))} credits
        </p>
      )}
    </div>
  );
}
