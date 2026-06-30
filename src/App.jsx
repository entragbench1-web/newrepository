import { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import StudioSection from './components/StudioSection';
import WhySection from './components/WhySection';
import HowItWorksSection from './components/HowItWorksSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import UseCasesSection from './components/UseCasesSection';
import SocialImpactSection from './components/SocialImpactSection';
import PricingSection from './components/PricingSection';
import TechnologySection from './components/TechnologySection';
import TestimonialsSection from './components/TestimonialsSection';
import ImagePreviewModal from './components/ImagePreviewModal';
import Footer from './components/Footer';
import PartnersSection from './components/PartnersSection';
import AuthModal from './auth/AuthModal';
import {
  sendValidationCode,
  signInWithOtp,
  signInWithPassword,
  signUpWithPassword,
  validateSignupActivationCode,
  resetPasswordWithOtp,
  createAuthSessionFromAuthResult,
} from './auth/api';
import { readAuthSession, persistAuthSession, clearAuthSession } from './auth/storage';

function getInitialTheme() {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('xfloor-theme');
    if (stored) return stored === 'dark';
    return true;
  }
  return true;
}

export default function App() {
  const [dark, setDark] = useState(getInitialTheme);
  const [authOpen, setAuthOpen] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [session, setSession] = useState(() => readAuthSession());
  const [logoutConfirm, setLogoutConfirm] = useState(false);
  const [previewImg, setPreviewImg] = useState(null);
  const pendingCreateFloor = useRef(false);

  // Global image click → preview modal (skip nav logo, avatars, icons)
  useEffect(() => {
    const handler = (e) => {
      const img = e.target.closest('img');
      if (!img) return;
      if (img.closest('nav')) return;
      if (img.width < 40 || img.height < 40) return;
      e.preventDefault();
      setPreviewImg({ src: img.src, alt: img.alt });
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('xfloor-theme', dark ? 'dark' : 'light');
  }, [dark]);

  const toggleTheme = () => setDark(d => !d);

  function withAuth(fn) {
    return async (...args) => {
      setAuthLoading(true);
      setAuthError(null);
      try {
        return await fn(...args);
      } catch (err) {
        setAuthError(err.message ?? 'Something went wrong.');
        throw err;
      } finally {
        setAuthLoading(false);
      }
    };
  }

  const handleSendLoginOtp = withAuth(async ({ identifier, useEmail }) => {
    await sendValidationCode(identifier, useEmail, '5');
  });

  function afterLogin(newSession) {
    persistAuthSession(newSession);
    setSession(newSession);
    setAuthOpen(false);
    if (pendingCreateFloor.current) {
      pendingCreateFloor.current = false;
      window.open(`https://xfloor.ai/create`, '_blank', 'noopener,noreferrer');
    }
  }

  const handleLoginWithOtp = withAuth(async ({ identifier, useEmail, otp }) => {
    const result = await signInWithOtp(identifier, otp, useEmail);
    const newSession = createAuthSessionFromAuthResult(result);
    afterLogin(newSession);
  });

  const handleLoginWithPassword = withAuth(async ({ identifier, useEmail, password }) => {
    const result = await signInWithPassword(identifier, password, useEmail);
    const newSession = createAuthSessionFromAuthResult(result);
    afterLogin(newSession);
  });

  const handleSignup = withAuth(async ({ name, identifier, useEmail, password }) => {
    const result = await signUpWithPassword({ name, identifier, useEmail, password });
    const regCode = String(result.reg_code ?? result.regCode ?? result.registration_code ?? '');
    return { regCode };
  });

  const handleVerifySignupOtp = withAuth(async ({ regCode, identifier, useEmail, password, otp, name }) => {
    const result = await validateSignupActivationCode(regCode, otp);
    const newSession = createAuthSessionFromAuthResult(result, name);
    afterLogin(newSession);
  });

  const handleForgotSendOtp = withAuth(async ({ identifier, useEmail }) => {
    await sendValidationCode(identifier, useEmail, '6');
  });

  const handleResetPassword = withAuth(async ({ identifier, useEmail, otp, password }) => {
    await resetPasswordWithOtp({ identifier, useEmail, otp, newPassword: password });
    setAuthOpen(false);
  });

  function handleLogout() {
    try { clearAuthSession(); } catch (_) {}
    // Delete all cookies by name
    try {
      const cookieNames = document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(Boolean);
      cookieNames.forEach(name => {
        const expire = `=; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; path=/`;
        document.cookie = name + expire;
        document.cookie = name + expire + `; domain=${window.location.hostname}`;
        document.cookie = name + expire + `; domain=.xfloor.ai`;
      });
    } catch (_) {}
    try { localStorage.clear(); } catch (_) {}
    try { sessionStorage.clear(); } catch (_) {}
    setSession(null);
    window.location.href = window.location.href;
  }

  function confirmLogout() {
    clearAuthSession();
    setSession(null);
    setLogoutConfirm(false);
  }

  function handleCreateFloor() {
    if (session) {
      window.open(`https://xfloor.ai/create`, '_blank', 'noopener,noreferrer');
    } else {
      pendingCreateFloor.current = true;
      setAuthError(null);
      setAuthOpen(true);
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a14] transition-colors duration-300">
      <Navbar
        dark={dark}
        toggleTheme={toggleTheme}
        session={session}
        onLoginClick={() => { setAuthError(null); setAuthOpen(true); }}
        onLogout={handleLogout}
        onCreateFloor={handleCreateFloor}
      />
      <main>
        <Hero onCreateFloor={handleCreateFloor} />
        <ProductSection />
        <StudioSection />
        <HowItWorksSection />
        <WhySection />
        <CapabilitiesSection />
        <UseCasesSection />
        <SocialImpactSection />
        <PricingSection />
        <TechnologySection />
      </main>
      {/* <TestimonialsSection /> */}
      <PartnersSection />
      <Footer />

      {/* Logout confirmation */}
      {logoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-6 w-full max-w-sm border border-slate-200 dark:border-slate-700">
            <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-1">Log out?</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">Are you sure you want to log out?</p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setLogoutConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmLogout}
                className="px-4 py-2 text-sm font-semibold text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-colors"
              >
                Yes, log out
              </button>
            </div>
          </div>
        </div>
      )}

      {previewImg && (
        <ImagePreviewModal
          src={previewImg.src}
          alt={previewImg.alt}
          onClose={() => setPreviewImg(null)}
        />
      )}

      <AuthModal
        open={authOpen}
        loading={authLoading}
        error={authError}
        onClose={() => setAuthOpen(false)}
        onSendLoginOtp={handleSendLoginOtp}
        onLoginWithOtp={handleLoginWithOtp}
        onLoginWithPassword={handleLoginWithPassword}
        onSignup={handleSignup}
        onVerifySignupOtp={handleVerifySignupOtp}
        onForgotSendOtp={handleForgotSendOtp}
        onResetPassword={handleResetPassword}
      />
    </div>
  );
}
