import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider, db } from '../firebase.js';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export default function AuthGate({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u || null);
      setReady(true);
      if (u) {
        const ref = doc(db, 'users', u.uid);
        const snap = await getDoc(ref);
        if (!snap.exists()) {
          await setDoc(ref, {
            uid: u.uid,
            email: u.email || '',
            displayName: u.displayName || '',
            balance: 1000,
            createdAt: Date.now()
          });
        }
      }
    });
    return () => unsub();
  }, []);

  if (!ready) return <div className="container"><p>Loading...</p></div>;

  if (!user) {
    return (
      <div className="container">
        <div className="card">
          <h3>Sign in to continue</h3>
          <button onClick={() => signInWithPopup(auth, googleProvider)}>
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="header">
        <div className="nav">
          <span>{user.displayName || user.email}</span>
        </div>
        <button onClick={() => signOut(auth)}>Sign out</button>
      </div>
      {children}
    </div>
  );
}
