import { useEffect, useMemo, useRef, useState } from 'react';

const OTP_LENGTH = 6;

export default function AuthModal(props) {
  const formRef = useRef(null);
  const [view, setView] = useState('default');
  const [useEmail, setUseEmail] = useState(true);
  const [mobileOrEmail, setMobileOrEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpView, setOtpView] = useState(false);
  const [otpDigits, setOtpDigits] = useState(Array.from({ length: OTP_LENGTH }, () => ''));
  const [maskedInput, setMaskedInput] = useState('');
  const [regCode, setRegCode] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const isDefault = view === 'default';
  const isLogin = view === 'login';
  const isSignup = view === 'signup';
  const isForgot = view === 'forgot';

  useEffect(() => {
    if (!props.open) {
      setView('default');
      setUseEmail(true);
      setMobileOrEmail('');
      setUserName('');
      setPassword('');
      setConfirmPassword('');
      setShowPassword(false);
      setShowConfirmPassword(false);
      setOtpView(false);
      setOtpDigits(Array.from({ length: OTP_LENGTH }, () => ''));
      setMaskedInput('');
      setRegCode('');
      setFieldErrors({});
    }
  }, [props.open]);

  const globalError = useMemo(() => props.error || fieldErrors.general || '', [props.error, fieldErrors.general]);

  if (!props.open) return null;

  function setError(key, value) {
    setFieldErrors((current) => ({ ...current, [key]: value }));
  }

  function clearError(key) {
    setFieldErrors((current) => ({ ...current, [key]: '' }));
  }

  function resetToDefault() {
    setView('default');
    setOtpView(false);
    setOtpDigits(Array.from({ length: OTP_LENGTH }, () => ''));
    setFieldErrors({});
  }

  function maskInput(value) {
    if (useEmail) {
      const [user, domain] = value.split('@');
      if (!domain) return value;
      const maskedUser = user.length > 2 ? `${user[0]}***${user.slice(-1)}` : '***';
      return `${maskedUser}@${domain}`;
    }
    return value.replace(/^(\d{2})\d{6}(\d{2})$/, '$1******$2');
  }

  function validateIdentifier() {
    const value = mobileOrEmail.trim();
    if (!value) {
      setError('mobileOrEmail', `Enter ${useEmail ? 'email' : 'mobile number'}`);
      return false;
    }
    if (useEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError('mobileOrEmail', 'Enter valid email');
      return false;
    }
    if (!useEmail && !/^\d{10}$/.test(value)) {
      setError('mobileOrEmail', 'Enter valid 10-digit mobile number');
      return false;
    }
    clearError('mobileOrEmail');
    return true;
  }

  function validatePasswordFields(requireConfirm = false) {
    const pwd = password.trim();
    if (!pwd) {
      setError('password', 'Password is required');
      return false;
    }
    if (pwd.length < 8) {
      setError('password', 'Password must be at least 8 characters');
      return false;
    }
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!passwordRegex.test(pwd)) {
      setError('password', 'Password must contain uppercase, lowercase, number & special character');
      return false;
    }
    clearError('password');

    if (requireConfirm) {
      if (!confirmPassword.trim()) {
        setError('confirmPassword', 'Confirm Password is required');
        return false;
      }
      if (pwd !== confirmPassword.trim()) {
        setError('confirmPassword', 'Passwords do not match');
        return false;
      }
      clearError('confirmPassword');
    }
    return true;
  }

  function getOtpValue() {
    return otpDigits.join('');
  }

  function updateOtpDigit(index, value) {
    const digit = value.replace(/\D/g, '').slice(-1);
    setOtpDigits((current) => {
      const next = [...current];
      next[index] = digit;
      return next;
    });
    if (digit && index < OTP_LENGTH - 1) {
      const next = document.getElementById(`auth-otp-${index + 1}`);
      next?.focus();
    }
  }

  function focusField(fieldName) {
    const element = formRef.current?.querySelector(`[data-auth-field="${fieldName}"]`);
    element?.focus();
  }

  function handleFieldAdvance(event, nextField) {
    if (event.key !== 'Enter' && event.key !== 'Tab') return;
    if (!nextField) return;
    event.preventDefault();
    focusField(nextField);
  }

  async function sendOtpForLogin() {
    if (!validateIdentifier()) return;
    await props.onSendLoginOtp({ identifier: mobileOrEmail.trim(), useEmail });
    setOtpView(true);
    setMaskedInput(maskInput(mobileOrEmail.trim()));
  }

  async function verifyOtpLogin() {
    const otp = getOtpValue();
    if (otp.length < 4) {
      setError('otp', 'Enter valid OTP');
      return;
    }
    clearError('otp');
    await props.onLoginWithOtp({ identifier: mobileOrEmail.trim(), useEmail, otp });
  }

  async function handlePasswordLogin() {
    if (!validateIdentifier()) return;
    if (!password.trim()) {
      setError('password', 'Password is required');
      return;
    }
    clearError('password');
    await props.onLoginWithPassword({ identifier: mobileOrEmail.trim(), useEmail, password: password.trim() });
  }

  async function handleSignupSendOtp() {
    if (!userName.trim()) {
      setError('userName', 'Name is required');
      return;
    }
    clearError('userName');
    if (!validateIdentifier()) return;
    if (!validatePasswordFields(true)) return;
    const result = await props.onSignup({
      name: userName.trim(),
      identifier: mobileOrEmail.trim(),
      useEmail,
      password: password.trim(),
    });
    setRegCode(result.regCode);
    setOtpView(true);
    setMaskedInput(maskInput(mobileOrEmail.trim()));
    setOtpDigits(Array.from({ length: OTP_LENGTH }, () => ''));
  }

  async function handleSignupVerifyOtp() {
    const otp = getOtpValue();
    if (otp.length !== 6) {
      setError('otp', 'Enter 6-digit activation code');
      return;
    }
    clearError('otp');
    await props.onVerifySignupOtp({
      regCode,
      identifier: mobileOrEmail.trim(),
      useEmail,
      password: password.trim(),
      otp,
      name: userName.trim(),
    });
  }

  async function handleForgotContinue() {
    if (!validateIdentifier()) return;
    await props.onForgotSendOtp({ identifier: mobileOrEmail.trim(), useEmail });
    setOtpView(true);
    setMaskedInput(maskInput(mobileOrEmail.trim()));
  }

  async function handlePasswordReset() {
    const otp = getOtpValue();
    if (otp.length < 6) {
      setError('otp', 'Enter a valid OTP');
      return;
    }
    clearError('otp');
    if (!validatePasswordFields(true)) return;
    await props.onResetPassword({
      identifier: mobileOrEmail.trim(),
      useEmail,
      otp,
      password: password.trim(),
      confirmPassword: confirmPassword.trim(),
    });
  }

  async function handleResendOtp() {
    await props.onForgotSendOtp({ identifier: mobileOrEmail.trim(), useEmail });
    setOtpDigits(Array.from({ length: OTP_LENGTH }, () => ''));
  }

  function renderHeader() {
    if (isForgot) return 'Forgot your password?';
    if (isSignup) return 'Create your account';
    return 'xFloor.ai';
  }

  function renderSubtext() {
    if (isForgot) return 'Enter your mobile or email to receive an OTP.';
    if (isSignup) return 'Signup with email or mobile.';
    return 'Login with your mobile number or email.';
  }

  const fieldClass =
    'w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2.5 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900';
  const primaryButtonClass =
    'w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60';
  const subtleButtonClass =
    'rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 transition hover:bg-slate-50 dark:hover:bg-slate-700';
  const helperLinkClass = 'text-[13px] font-medium text-blue-500 dark:text-blue-400 transition hover:text-blue-600 dark:hover:text-blue-300 hover:underline';

  function EyeIcon({ open }) {
    return open ? (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
        <path d="M3 3l18 18" />
        <path d="M10.6 10.7A3 3 0 0 0 13.3 13.4" />
        <path d="M9.9 5.2A11.7 11.7 0 0 1 12 5c6.5 0 10 7 10 7a17.2 17.2 0 0 1-4 4.6" />
        <path d="M6.2 6.3A17.4 17.4 0 0 0 2 12s3.5 7 10 7a10.8 10.8 0 0 0 4.2-.8" />
      </svg>
    );
  }

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-sm">
      <div className="relative w-full max-w-[460px] overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/95 shadow-2xl">
        <div className="border-b border-slate-200/80 dark:border-slate-700/80 bg-gradient-to-r from-slate-50 to-blue-50/70 dark:from-slate-800 dark:to-slate-800/80 px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Studio Access</p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{renderHeader()}</h1>
              <p className="mt-1.5 max-w-sm text-sm text-slate-600 dark:text-slate-300">{renderSubtext()}</p>
            </div>
            <button
              type="button"
              onClick={props.onClose}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-400 transition hover:border-slate-300 dark:hover:border-slate-500 hover:text-slate-700 dark:hover:text-slate-200"
            >
              ✕
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setUseEmail(true)}
                disabled={otpView}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  useEmail ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                } disabled:opacity-50`}
              >
                Email
              </button>
              <button
                type="button"
                onClick={() => setUseEmail(false)}
                disabled={otpView}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  !useEmail ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                } disabled:opacity-50`}
              >
                Mobile
              </button>
            </div>

            {!isForgot ? (
              <button
                type="button"
                onClick={() => {
                  if (isSignup) {
                    resetToDefault();
                  } else {
                    setView('signup');
                    setOtpView(false);
                    setOtpDigits(Array.from({ length: OTP_LENGTH }, () => ''));
                  }
                }}
                className={subtleButtonClass}
              >
                {isSignup ? 'Login' : 'Signup'}
              </button>
            ) : null}
          </div>
        </div>

        <div className="px-6 pb-6 pt-5">
          <form
            ref={formRef}
            className="flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              void (() => {
                if (isDefault && !otpView) return sendOtpForLogin();
                if (isDefault && otpView) return verifyOtpLogin();
                if (isLogin && !otpView) return handlePasswordLogin();
                if (isSignup && !otpView) return handleSignupSendOtp();
                if (isSignup && otpView) return handleSignupVerifyOtp();
                if (isForgot && !otpView) return handleForgotContinue();
                if (isForgot && otpView) return handlePasswordReset();
                return Promise.resolve();
              })();
            }}
          >
            {isSignup && !otpView ? (
              <>
                <input
                  data-auth-field="name"
                  value={userName}
                  onChange={(event) => {
                    setUserName(event.target.value);
                    clearError('userName');
                  }}
                  onKeyDown={(event) => handleFieldAdvance(event, 'identifier')}
                  placeholder="Enter your Name"
                  className={fieldClass}
                />
                {fieldErrors.userName ? <p className="text-xs text-rose-600">{fieldErrors.userName}</p> : null}
              </>
            ) : null}

            <div className="flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2.5 shadow-sm transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:ring-blue-900">
              {!useEmail ? <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">+91</span> : null}
              <input
                data-auth-field="identifier"
                value={mobileOrEmail}
                onChange={(event) => {
                  setMobileOrEmail(useEmail ? event.target.value : event.target.value.replace(/\D/g, ''));
                  clearError('mobileOrEmail');
                }}
                onKeyDown={(event) => {
                  const nextField = isSignup || isLogin ? 'password' : undefined;
                  handleFieldAdvance(event, nextField);
                }}
                placeholder={useEmail ? 'Enter your Email ID' : 'Enter your Mobile Number'}
                className="flex-1 border-none bg-transparent text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none"
                readOnly={otpView}
              />
            </div>
            {fieldErrors.mobileOrEmail ? <p className="text-xs text-rose-600">{fieldErrors.mobileOrEmail}</p> : null}

            {isLogin || isSignup || (isForgot && otpView) ? (
              <>
                <div className="relative">
                  <input
                    data-auth-field="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      clearError('password');
                    }}
                    onKeyDown={(event) =>
                      handleFieldAdvance(event, isSignup || isForgot ? 'confirmPassword' : undefined)
                    }
                    placeholder="Password"
                    className={`${fieldClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute inset-y-0 right-0 inline-flex w-10 items-center justify-center text-slate-400 dark:text-slate-500 transition hover:text-slate-700 dark:hover:text-slate-300"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
                {fieldErrors.password ? <p className="text-xs text-rose-600">{fieldErrors.password}</p> : null}
              </>
            ) : null}

            {isSignup || (isForgot && otpView) ? (
              <>
                <div className="relative">
                  <input
                    data-auth-field="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(event) => {
                      setConfirmPassword(event.target.value);
                      clearError('confirmPassword');
                    }}
                    placeholder="Confirm Password"
                    className={`${fieldClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((current) => !current)}
                    className="absolute inset-y-0 right-0 inline-flex w-10 items-center justify-center text-slate-400 dark:text-slate-500 transition hover:text-slate-700 dark:hover:text-slate-300"
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    <EyeIcon open={showConfirmPassword} />
                  </button>
                </div>
                {fieldErrors.confirmPassword ? <p className="text-xs text-rose-600">{fieldErrors.confirmPassword}</p> : null}
              </>
            ) : null}

            {isLogin ? (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setView('forgot');
                    setOtpView(false);
                    setOtpDigits(Array.from({ length: OTP_LENGTH }, () => ''));
                  }}
                  className={helperLinkClass}
                >
                  Forgot password?
                </button>
              </div>
            ) : null}

            {otpView ? (
              <>
                <div className="mt-1 flex justify-center gap-2">
                  {otpDigits.map((digit, index) => (
                    <input
                      key={index}
                      id={`auth-otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(event) => updateOtpDigit(index, event.target.value)}
                      onKeyDown={(event) => {
                        if ((event.key === 'Enter' || event.key === 'Tab') && index < OTP_LENGTH - 1) {
                          event.preventDefault();
                          const next = document.getElementById(`auth-otp-${index + 1}`);
                          next?.focus();
                          return;
                        }
                        if (event.key === 'Backspace' && !otpDigits[index] && index > 0) {
                          const previous = document.getElementById(`auth-otp-${index - 1}`);
                          previous?.focus();
                        }
                      }}
                      className="h-12 w-11 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-center text-lg font-semibold text-slate-900 dark:text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900"
                    />
                  ))}
                </div>
                {fieldErrors.otp ? <p className="text-xs text-rose-600">{fieldErrors.otp}</p> : null}

                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-center text-sm text-slate-600 dark:text-slate-300">
                  <p>
                    Sending OTP to <span className="font-semibold text-slate-700 dark:text-slate-100">{maskedInput}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => void handleResendOtp()}
                    disabled={props.loading}
                    className={`${helperLinkClass} mt-1 disabled:opacity-50`}
                  >
                    {props.loading ? 'Sending...' : 'Resend OTP'}
                  </button>
                </div>
              </>
            ) : null}

            {globalError ? <p className="text-xs text-rose-600">{globalError}</p> : null}

            {isDefault ? (
              <>
                {!otpView ? (
                  <button type="submit" disabled={props.loading} className={primaryButtonClass}>
                    Continue
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void verifyOtpLogin()}
                    disabled={props.loading}
                    className={primaryButtonClass}
                  >
                    Verify OTP
                  </button>
                )}

                <div className="text-center text-[11.5px] leading-5 text-slate-500 dark:text-slate-400">
                  Selecting 'Continue' confirms that you agree to Floor's{' '}
                  <a href="https://xfloor.ai/ipomo/blog1551084548304/1642341504453" className="text-blue-600 underline">
                    Terms
                  </a>{' '}
                  and{' '}
                  <a href="https://xfloor.ai/ipomo/blog1551084548304/1707637983097" className="text-blue-600 underline">
                    Privacy
                  </a>.
                </div>

                <div className="mt-2 flex items-center gap-3">
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">or connect with</span>
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setView('login');
                    setOtpView(false);
                  }}
                  className={helperLinkClass}
                >
                  Login with Password
                </button>
              </>
            ) : null}

            {!isDefault ? (
              <>
                {!otpView ? (
                  <button type="submit" disabled={props.loading} className={primaryButtonClass}>
                    {isForgot ? 'Send OTP' : isSignup ? 'Continue' : 'Login'}
                  </button>
                ) : null}

                {(isSignup || isLogin) && otpView ? (
                  <button
                    type="button"
                    onClick={() => void (isSignup ? handleSignupVerifyOtp() : verifyOtpLogin())}
                    disabled={props.loading}
                    className={primaryButtonClass}
                  >
                    {isSignup ? 'Verify & Create Account' : 'Verify OTP'}
                  </button>
                ) : null}

                {isForgot && otpView ? (
                  <button
                    type="button"
                    onClick={() => void handlePasswordReset()}
                    disabled={props.loading}
                    className={primaryButtonClass}
                  >
                    Reset Password
                  </button>
                ) : null}

                {isLogin || isSignup ? (
                  <p className="text-center text-[11.5px] leading-5 text-slate-500 dark:text-slate-400">
                    Selecting '{isSignup ? 'Continue' : 'Login'}' confirms that you agree to Floor's{' '}
                    <a href="https://xfloor.ai/ipomo/blog1551084548304/1642341504453" className="text-blue-600 underline">
                      Terms
                    </a>{' '}
                    &{' '}
                    <a href="https://xfloor.ai/ipomo/blog1551084548304/1707637983097" className="text-blue-600 underline">
                      Privacy
                    </a>
                    .{isSignup ? ' Your floor profile will be created.' : null}
                  </p>
                ) : null}

                <div className="mt-1 flex justify-center">
                  <button type="button" onClick={resetToDefault} className={helperLinkClass}>
                    Login with OTP
                  </button>
                </div>
              </>
            ) : null}
          </form>

          {isDefault ? (
            <div className="mt-5 flex justify-center gap-5 border-t border-slate-200 dark:border-slate-700 pt-4 text-[13px] font-medium text-slate-500 dark:text-slate-400">
              <a
                href="https://play.google.com/store/apps/details?id=com.ipomo.room&pli=1"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-blue-600 hover:underline"
              >
                Android
              </a>
              <a
                href="https://apps.apple.com/us/app/floor-so/id1154385337?ls=1"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-blue-600 hover:underline"
              >
                iOS
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
