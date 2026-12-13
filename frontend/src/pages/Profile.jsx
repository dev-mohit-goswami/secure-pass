
import { useMemo, useState } from 'react';
import {
  Eye, EyeOff, UserRound, LockKeyhole, ShieldCheck,
  LogOut, Trash2, Save, Mail, CalendarDays
} from 'lucide-react';

import { api } from '../api';
import { useAuth } from '../auth';
import { analyze } from '../utils/password';
import Avatar from '../components/Avatar';
import Meter from '../components/Meter';

export default function Profile() {
  const { user, setUser, logout } = useAuth();

  const [info, setInfo] = useState({
    name: user.name || '',
    bio: user.bio || ''
  });

  const [infoMsg, setInfoMsg] = useState(null);

  const [pw, setPw] = useState({
    current: '',
    next: ''
  });

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNext, setShowNext] = useState(false);

  const [pwMsg, setPwMsg] = useState(null);
  const [savingInfo, setSavingInfo] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const r = useMemo(() => analyze(pw.next), [pw.next]);

  async function saveInfo(e) {
    e.preventDefault();
    setInfoMsg(null);
    setSavingInfo(true);

    try {
      const updatedUser = await api.updateProfile(info);
      setUser(updatedUser);
      setInfoMsg({ ok: true, text: 'Your profile has been updated successfully.' });
    } catch (err) {
      setInfoMsg({ ok: false, text: err.message || 'Unable to update profile.' });
    } finally {
      setSavingInfo(false);
    }
  }

  async function savePassword(e) {
    e.preventDefault();
    setPwMsg(null);

    if (pw.next.length < 8) {
      setPwMsg({ ok: false, text: 'Your new password must contain at least 8 characters.' });
      return;
    }

    setSavingPassword(true);

    try {
      await api.changePassword({
        current: pw.current,
        newPassword: pw.next
      });

      setPw({ current: '', next: '' });
      setShowCurrent(false);
      setShowNext(false);
      setPwMsg({ ok: true, text: 'Your password has been changed successfully.' });
    } catch (err) {
      setPwMsg({ ok: false, text: err.message || 'Unable to change password.' });
    } finally {
      setSavingPassword(false);
    }
  }

  async function remove() {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete your account and all saved scores? This action cannot be undone.'
    );

    if (!confirmed) return;

    setDeleting(true);

    try {
      await api.deleteAccount();
      logout();
    } catch (err) {
      setPwMsg({ ok: false, text: err.message || 'Unable to delete account.' });
      setDeleting(false);
    }
  }

  const Msg = ({ m }) => {
    if (!m) return null;

    return (
      <p
        role="status"
        className={`rounded-lg px-4 py-3 text-sm ${
          m.ok
            ? 'bg-green-50 text-green-800'
            : 'bg-red-50 text-red-700'
        }`}
      >
        {m.text}
      </p>
    );
  };

  const PasswordField = ({
    label,
    value,
    onChange,
    visible,
    onToggle,
    autoComplete,
    minLength
  }) => (
    <label className="block text-sm font-semibold text-ink">
      {label}

      <div className="relative mt-2">
        <input
          required
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          minLength={minLength}
          maxLength={72}
          className="field pr-12"
        />

        <button
          type="button"
          onClick={onToggle}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/60 hover:text-brand"
        >
          {visible ? <Eye size={19} /> : <EyeOff size={19} />}
        </button>
      </div>
    </label>
  );

  return (
    <div className="min-h-screen bg-mist px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">

        {/* Page heading */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-brand">
            <ShieldCheck size={18} />
            SecurePass Account
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Account settings
          </h1>

          <p className="mt-2 text-ink/65">
            Manage your personal information and keep your account secure.
          </p>
        </div>

        {/* Profile card */}
        <section className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center gap-4">
            <Avatar name={user.name} size="h-16 w-16 text-2xl" />

            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold text-ink">
                {user.name}
              </h2>

              <p className="mt-1 flex items-center gap-2 break-all text-sm text-ink/65">
                <Mail size={15} />
                {user.email}
              </p>

              {user.createdAt && (
                <p className="mt-1 flex items-center gap-2 text-sm text-ink/60">
                  <CalendarDays size={15} />
                  Member since {new Date(user.createdAt).toLocaleDateString()}
                </p>
              )}
            </div>

            <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800">
              Active account
            </span>
          </div>
        </section>

        {/* Personal details */}
        <section className="mt-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-brand/10 p-3 text-brand">
              <UserRound size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink">Personal details</h2>
              <p className="text-sm text-ink/60">
                Update your name and profile information.
              </p>
            </div>
          </div>

          <form onSubmit={saveInfo} className="space-y-5">
            <label className="block text-sm font-semibold text-ink">
              Full name

              <input
                required
                maxLength={80}
                value={info.name}
                onChange={(e) =>
                  setInfo({ ...info, name: e.target.value })
                }
                className="field mt-2"
                placeholder="Enter your full name"
              />
            </label>

            <label className="block text-sm font-semibold text-ink">
              About you

              <textarea
                rows="4"
                maxLength={300}
                value={info.bio}
                onChange={(e) =>
                  setInfo({ ...info, bio: e.target.value })
                }
                className="field mt-2 resize-none"
                placeholder="Write something about yourself..."
              />

              <span className="mt-1 block text-right text-xs font-normal text-ink/50">
                {info.bio.length}/300 characters
              </span>
            </label>

            <Msg m={infoMsg} />

            <button
              type="submit"
              disabled={savingInfo}
              className="btn-primary inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={17} />
              {savingInfo ? 'Saving...' : 'Save changes'}
            </button>
          </form>
        </section>

        {/* Change password */}
        <section className="mt-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-brand/10 p-3 text-brand">
              <LockKeyhole size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink">Change password</h2>
              <p className="text-sm text-ink/60">
                Choose a strong password to protect your account.
              </p>
            </div>
          </div>

          <form onSubmit={savePassword} className="space-y-5">
            <PasswordField
              label="Current password"
              value={pw.current}
              onChange={(e) =>
                setPw({ ...pw, current: e.target.value })
              }
              visible={showCurrent}
              onToggle={() => setShowCurrent((prev) => !prev)}
              autoComplete="current-password"
            />

            <PasswordField
              label="New password"
              value={pw.next}
              onChange={(e) =>
                setPw({ ...pw, next: e.target.value })
              }
              visible={showNext}
              onToggle={() => setShowNext((prev) => !prev)}
              autoComplete="new-password"
              minLength={8}
            />

            {pw.next && (
              <div className="rounded-xl bg-mist p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink">
                    Password strength
                  </span>

                  <span
                    className="text-sm font-bold"
                    style={{ color: r.color }}
                  >
                    {r.label}
                  </span>
                </div>

                <Meter
                  score={r.score}
                  levelIndex={r.levelIndex}
                  active
                />

                <p className="mt-2 text-xs text-ink/60">
                  Try using a mix of uppercase letters, lowercase letters,
                  numbers and symbols.
                </p>
              </div>
            )}

            <Msg m={pwMsg} />

            <button
              type="submit"
              disabled={savingPassword}
              className="btn-primary inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LockKeyhole size={17} />
              {savingPassword ? 'Updating...' : 'Update password'}
            </button>
          </form>
        </section>

        {/* Account actions */}
        <section className="mt-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-ink">
            Session and account
          </h2>

          <p className="mt-2 text-sm text-ink/60">
            Manage your current session or permanently remove your account.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={logout}
              className="btn-ghost inline-flex items-center gap-2"
            >
              <LogOut size={17} />
              Log out
            </button>

            <button
              type="button"
              onClick={remove}
              disabled={deleting}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-60"
            >
              <Trash2 size={17} />
              {deleting ? 'Deleting...' : 'Delete account'}
            </button>
          </div>
        </section>

        <p className="mt-8 text-center text-xs text-ink/50">
          <ShieldCheck className="mr-1 inline" size={14} />
          Your account security matters. Never share your password with anyone.
        </p>

      </div>
    </div>
  );
}
