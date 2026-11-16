import React, { useState } from 'react';
import {
  ShieldCheck,
  LogIn,
  LogOut,
  AlertCircle,
  RefreshCw,
  ArrowLeft,
  Loader2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Award,
  Megaphone,
} from 'lucide-react';
import { useFirebase } from '../../context/FirebaseContext';
import { useData } from '../../context/DataContext';
import { FIREBASE_PROJECT_ID, FIRESTORE_DATABASE_ID } from '../../firebase';
import { LionsEmblem } from '../common/LionsEmblem';
import { ActivitiesAdminSection } from './ActivitiesAdminSection';
import { NoticeBoardAdminSection } from './NoticeBoardAdminSection';

interface AdminDashboardProps {
  onNavigate: (path: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const {
    user,
    authReady,
    isAdmin,
    adminCheckLoading,
    firestoreStatus,
    signInWithEmail,
    sendPasswordReset,
    signOutUser,
    refreshConnection,
  } = useFirebase();
  const { firestoreData } = useData();

  const [activeSection, setActiveSection] = useState<'activities' | 'notices'>('activities');
  const [authBusy, setAuthBusy] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authFeedback, setAuthFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const getAuthErrorMessage = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found'
    ) {
      return 'Invalid email or password. Please check your credentials and try again.';
    }
    if (code === 'auth/invalid-email') {
      return 'Please enter a valid administrator email address.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Too many failed attempts. Please wait a few minutes or reset your password.';
    }
    if (code === 'auth/operation-not-allowed') {
      return 'Email/Password sign-in is not yet enabled in Firebase Authentication Console.';
    }
    if (code === 'auth/user-disabled') {
      return 'This account has been disabled. Contact the primary administrator.';
    }
    return err instanceof Error ? err.message : 'Sign-in failed. Please try again.';
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthFeedback(null);
    if (!loginEmail.trim() || !loginPassword) {
      setAuthFeedback({ type: 'error', text: 'Please enter both email and password.' });
      return;
    }
    setAuthBusy(true);
    try {
      await signInWithEmail(loginEmail, loginPassword);
    } catch (err) {
      setAuthFeedback({ type: 'error', text: getAuthErrorMessage(err) });
    } finally {
      setAuthBusy(false);
    }
  };

  const handlePasswordReset = async () => {
    setAuthFeedback(null);
    if (!loginEmail.trim()) {
      setAuthFeedback({
        type: 'error',
        text: 'Enter your administrator email address above, then click Forgot Password.',
      });
      return;
    }
    setAuthBusy(true);
    try {
      await sendPasswordReset(loginEmail);
      setAuthFeedback({
        type: 'success',
        text: `Password reset link sent to ${loginEmail.trim()}. Check your inbox.`,
      });
    } catch (err) {
      setAuthFeedback({ type: 'error', text: getAuthErrorMessage(err) });
    } finally {
      setAuthBusy(false);
    }
  };

  if (!authReady || adminCheckLoading) {
    return (
      <div className="min-h-[70vh] bg-[#f8fafc] flex flex-col items-center justify-center p-6">
        <Loader2 className="w-8 h-8 text-[#0b1e3b] animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-600">Connecting to Firebase Admin Services...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <section className="relative min-h-[calc(100vh-5rem)] bg-[#f8fafc] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          aria-label="Back to Website"
          title="Back to Website"
          className="absolute top-6 left-4 sm:left-8 inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-600 hover:text-[#0b1e3b] hover:bg-slate-200/70 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="w-full max-w-md space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <LionsEmblem size="xl" />
            <div className="space-y-1">
              <h1 className="text-2xl font-serif font-bold text-[#0b1e3b]">
                District 322C4 Admin Panel
              </h1>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                Sign in with your administrator email and password to manage website records.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleEmailLogin}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4 text-left"
          >
            {authFeedback && (
              <div
                className={`p-3 rounded-lg text-xs border ${
                  authFeedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border-rose-200 text-rose-700'
                }`}
              >
                {authFeedback.text}
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="admin-email" className="block text-xs font-semibold text-slate-700">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@lions322c4.org"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-700">
                  Password
                </label>
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={handlePasswordReset}
                  className="text-[11px] font-semibold text-[#0b1e3b] hover:underline cursor-pointer disabled:opacity-50"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={authBusy}
              className="w-full py-3 px-4 bg-[#0b1e3b] hover:bg-[#07152b] text-white text-sm font-semibold rounded-xl shadow-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 mt-2"
            >
              {authBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4 text-[#fbbf24]" />}
              <span>{authBusy ? 'Signing In...' : 'Sign In'}</span>
            </button>
          </form>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="relative min-h-[calc(100vh-5rem)] bg-[#f8fafc] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          aria-label="Back to Website"
          title="Back to Website"
          className="absolute top-6 left-4 sm:left-8 inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-600 hover:text-[#0b1e3b] hover:bg-slate-200/70 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm max-w-md w-full p-8 text-center space-y-5">
          <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-serif font-bold text-slate-900">
              You are not an admin
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              This account (<strong className="text-slate-900">{user.email}</strong>) is not authorized to access the District 322C4 Admin Panel.
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="w-full py-2.5 px-4 bg-[#0b1e3b] hover:bg-[#07152b] text-white text-xs font-semibold rounded-xl cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Back to Login</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div id="admin-panel" className="min-h-screen bg-[#f8fafc] flex flex-col">
      {/* Admin Header */}
      <section className="bg-[#07152b] text-white py-8 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-amber-400">
                <ShieldCheck className="w-4 h-4" />
                Admin Panel
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold ${
                  firestoreStatus === 'connected'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                    : 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${firestoreStatus === 'connected' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                {firestoreStatus === 'connected'
                  ? `Connected • ${FIREBASE_PROJECT_ID} (${FIRESTORE_DATABASE_ID})`
                  : `Status: ${firestoreStatus}`}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight">
              District 322C4 Admin Panel
            </h1>
            <p className="text-xs text-slate-300">
              Signed in as <strong className="text-white">{user.email}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void refreshConnection()}
              className="px-3 py-2 text-xs font-semibold text-slate-200 bg-white/10 hover:bg-white/20 rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Test DB</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-3 py-2 text-xs font-semibold text-slate-200 bg-white/10 hover:bg-white/20 rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Live Site</span>
            </button>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="px-3.5 py-2 text-xs font-semibold text-amber-950 bg-[#fbbf24] hover:bg-amber-300 rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </section>

      {/* Admin Workspace */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-6">
        <div
          role="tablist"
          aria-label="Admin management sections"
          className="inline-flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'activities'}
            onClick={() => setActiveSection('activities')}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeSection === 'activities'
                ? 'bg-[#0b1e3b] text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Award className={`w-4 h-4 ${activeSection === 'activities' ? 'text-[#fbbf24]' : 'text-slate-400'}`} />
            <span>Activities & Impact</span>
            <span
              className={`ml-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold tabular-nums ${
                activeSection === 'activities'
                  ? 'bg-white/15 text-amber-300'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {firestoreData.welfareProjects.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'notices'}
            onClick={() => setActiveSection('notices')}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeSection === 'notices'
                ? 'bg-[#0b1e3b] text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Megaphone className={`w-4 h-4 ${activeSection === 'notices' ? 'text-[#fbbf24]' : 'text-slate-400'}`} />
            <span>Notice Board</span>
            <span
              className={`ml-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold tabular-nums ${
                activeSection === 'notices'
                  ? 'bg-white/15 text-amber-300'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {firestoreData.notices.length}
            </span>
          </button>
        </div>

        {activeSection === 'activities' ? (
          <ActivitiesAdminSection />
        ) : (
          <NoticeBoardAdminSection />
        )}
      </main>
    </div>
  );
};
