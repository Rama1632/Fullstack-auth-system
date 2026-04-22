import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout, refreshUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        setError('');
        await refreshUser();
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load your profile');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-glow backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">Dashboard</p>
            <h1 className="mt-3 font-display text-4xl text-white">
              Welcome back, {user?.name || 'User'}
            </h1>
            <p className="mt-2 max-w-2xl text-slate-300">
              This route is protected by JWT authentication. Your user profile is loaded from the
              Express API using the stored bearer token.
            </p>
          </div>
          <button
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
            onClick={handleLogout}
            type="button"
          >
            Logout
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 backdrop-blur sm:p-8">
            <h2 className="font-display text-3xl text-white">Authenticated profile</h2>
            {loading ? (
              <p className="mt-6 text-slate-300">Loading your account details...</p>
            ) : error ? (
              <div className="mt-6 rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </div>
            ) : (
              <div className="mt-6 grid gap-4">
                {[
                  ['Name', user?.name],
                  ['Email', user?.email],
                  ['Joined', user?.createdAt ? new Date(user.createdAt).toLocaleString() : '-']
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4"
                  >
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{label}</p>
                    <p className="mt-2 text-lg text-white">{value}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 backdrop-blur sm:p-8">
              <h2 className="font-display text-2xl text-white">What is included</h2>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-300">
                <li>Signup endpoint with hashed passwords</li>
                <li>Login endpoint returning a 7-day JWT</li>
                <li>Protected `GET /api/users/me` profile route</li>
                <li>Persistent login state in local storage</li>
              </ul>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-emerald-400/10 p-6 backdrop-blur sm:p-8">
              <h2 className="font-display text-2xl text-white">Next deployment step</h2>
              <p className="mt-4 text-sm leading-7 text-slate-200">
                Point the frontend `VITE_API_URL` at your deployed backend and set the backend
                environment variables for MySQL and JWT secrets on Render, Railway, or your
                preferred host.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
