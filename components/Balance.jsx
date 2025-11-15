import React, { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase.js';

export default function Balance({ uid }) {
  const [balance, setBalance] = useState(0);
  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'users', uid), (snap) => {
      setBalance(snap.data()?.balance ?? 0);
    });
    return () => unsub();
  }, [uid]);
  return <div>Credits: {balance}</div>;
}
