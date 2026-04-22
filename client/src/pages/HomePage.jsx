import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-glow backdrop-blur">
        <div className="grid gap-10 p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
              Full-stack auth starter
            </div>
            <div className="space-y-5">
              <h1 className="max-w-3xl font-display text-5xl leading-tight text-white sm:text-6xl">
                Secure your app with a clean React and Express authentication flow.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                This starter includes signup, login, JWT-based route protection, MySQL
                persistence, and a polished dashboard experience.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                className="rounded-2xl bg-emerald-400 px-6 py-3 text-center font-semibold text-slate-950 transition hover:bg-emerald-300"
                to="/signup"
              >
                Create account
              </Link>
              <Link
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10"
                to="/login"
              >
                Login
              </Link>
            </div>
          </div>

          <div className="grid gap-4 self-end">
            {[
              'JWT authentication with protected routes',
              'Sequelize ORM and MySQL schema support',
              'Password hashing with bcrypt',
              'Root workspace scripts for simple local startup'
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
