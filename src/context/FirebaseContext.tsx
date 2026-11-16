import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, testFirestoreConnection } from '../firebase';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'rjanaki696@gmail.com';

interface FirebaseContextType {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminCheckLoading: boolean;
  firestoreStatus: 'connecting' | 'connected' | 'offline' | 'error';
  signInWithEmail: (email: string, password: string) => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  refreshConnection: () => Promise<'connected' | 'offline' | 'error'>;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

async function evaluateAdminAccess(firebaseUser: User | null): Promise<boolean> {
  if (!firebaseUser) {
    return false;
  }

  const isBootstrappedAdmin =
    firebaseUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;
  if (isBootstrappedAdmin) {
    return true;
  }

  try {
    const adminSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
    return adminSnap.exists();
  } catch {
    return false;
  }
}

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminCheckLoading, setAdminCheckLoading] = useState(true);
  const [firestoreStatus, setFirestoreStatus] = useState<'connecting' | 'connected' | 'offline' | 'error'>('connecting');

  const refreshConnection = async () => {
    setFirestoreStatus('connecting');
    const status = await testFirestoreConnection();
    setFirestoreStatus(status);
    return status;
  };

  useEffect(() => {
    void refreshConnection();

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);

      if (!firebaseUser) {
        setIsAdmin(false);
        setAdminCheckLoading(false);
        return;
      }

      setAdminCheckLoading(true);
      try {
        const hasAdminAccess = await evaluateAdminAccess(firebaseUser);
        setIsAdmin(hasAdminAccess);
      } finally {
        setAdminCheckLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithEmail = async (email: string, password: string) => {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    const hasAdminAccess = await evaluateAdminAccess(cred.user);
    if (!hasAdminAccess) {
      await signOut(auth);
      throw new Error('You are not an admin.');
    }
    setIsAdmin(true);
  };

  const sendPasswordReset = async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  };

  const signOutUser = async () => {
    await signOut(auth);
  };

  return (
    <FirebaseContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        adminCheckLoading,
        firestoreStatus,
        signInWithEmail,
        sendPasswordReset,
        signOutUser,
        refreshConnection,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return ctx;
};
