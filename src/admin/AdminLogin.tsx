import { useState, type FormEvent } from 'react';
import { BanyanSutraLogoMark } from '../components/BanyanSutraIcons';
import { loginAdmin } from './adminApi';

interface AdminLoginProps {
  onSignedIn: (recoveryCodesRemaining: number) => void;
}

export function AdminLogin({ onSignedIn }: AdminLoginProps) {
  const [passphrase, setPassphrase] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [useRecovery, setUseRecovery] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await loginAdmin({
        passphrase,
        ...(useRecovery ? { recoveryCode: code } : { totp: code }),
      });

      if (res.ok && res.data.ok) {
        setPassphrase('');
        setCode('');
        onSignedIn(res.data.recoveryCodesRemaining ?? 0);
      } else {
        setError(res.data.error || 'Sign-in failed.');
      }
    } catch {
      setError('Sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex items-center justify-center p-5">
      <div className="w-full max-w-[440px] rounded-[20px] border border-[var(--sand)] bg-white p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <BanyanSutraLogoMark className="w-9 h-9 shrink-0" />
          <h1 className="font-serif text-[28px] font-medium text-[var(--green)]">
            BanyanSutra Admin
          </h1>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="admin-passphrase"
                className="block text-[15px] font-medium text-[var(--ink)]"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-[13px] font-medium text-[var(--green)] underline underline-offset-2 cursor-pointer"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <input
              id="admin-passphrase"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={passphrase}
              onChange={(e) => setPassphrase(e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[var(--sand)] bg-[var(--bg)] text-[16px]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-second-factor"
              className="block text-[15px] font-medium text-[var(--ink)] mb-1.5"
            >
              {useRecovery ? 'Recovery code' : 'Six-digit code'}
            </label>
            <input
              id="admin-second-factor"
              type="text"
              inputMode={useRecovery ? 'text' : 'numeric'}
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[var(--sand)] bg-[var(--bg)] font-mono text-[16px]"
            />
          </div>

          <div aria-live="polite">
            {error && (
              <p role="alert" className="text-[14.5px] font-medium text-[var(--accent-hover)]">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[52px] px-6 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-60 text-white text-[16px] font-medium cursor-pointer transition-colors"
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div className="pt-2 border-t border-[var(--sand)]">
          <button
            type="button"
            onClick={() => {
              setUseRecovery((prev) => !prev);
              setCode('');
              setError('');
            }}
            className="min-h-[44px] text-[14px] font-medium text-[var(--green)] underline underline-offset-4 cursor-pointer"
          >
            {useRecovery ? 'Use six-digit authenticator code' : 'Use a recovery code'}
          </button>
        </div>
      </div>
    </main>
  );
}
