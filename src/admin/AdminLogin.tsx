import { useState, type FormEvent } from 'react';
import { BanyanSutraLogoMark } from '../components/BanyanSutraIcons';
import { loginAdmin } from './adminApi';

interface AdminLoginProps {
  onSignedIn: () => void;
}

export function AdminLogin({ onSignedIn }: AdminLoginProps) {
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setError('Enter your admin passcode.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res = await loginAdmin(passcode);

      if (res.ok && res.data.ok) {
        setPasscode('');
        onSignedIn();
      } else {
        setError(res.data.error || 'Incorrect passcode.');
      }
    } catch {
      setError('Sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex items-center justify-center p-5">
      <div className="w-full max-w-[420px] rounded-[20px] border border-[var(--sand)] bg-white p-6 sm:p-8 space-y-6">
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
                htmlFor="admin-passcode"
                className="block text-[15px] font-medium text-[var(--ink)]"
              >
                Passcode
              </label>
              <button
                type="button"
                onClick={() => setShowPasscode((prev) => !prev)}
                className="text-[13px] font-medium text-[var(--green)] underline underline-offset-2 cursor-pointer"
              >
                {showPasscode ? 'Hide' : 'Show'}
              </button>
            </div>
            <input
              id="admin-passcode"
              type={showPasscode ? 'text' : 'password'}
              autoComplete="current-password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[var(--sand)] bg-[var(--bg)] text-[16px]"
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
      </div>
    </main>
  );
}
