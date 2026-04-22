import { useState } from 'react';

const initialState = {
  name: '',
  email: '',
  password: ''
};

const AuthForm = ({ mode, onSubmit, loading, error }) => {
  const [formData, setFormData] = useState(initialState);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(formData);

    if (mode === 'signup') {
      setFormData(initialState);
    } else {
      setFormData((current) => ({ ...current, password: '' }));
    }
  };

  const isSignup = mode === 'signup';

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {isSignup ? (
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Full name</span>
          <input
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-50 outline-none transition focus:border-emerald-400"
            name="name"
            type="text"
            placeholder="Alex Johnson"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>
      ) : null}

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-200">Email address</span>
        <input
          className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-50 outline-none transition focus:border-emerald-400"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-200">Password</span>
        <input
          className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-50 outline-none transition focus:border-emerald-400"
          name="password"
          type="password"
          placeholder="At least 6 characters"
          value={formData.password}
          onChange={handleChange}
          minLength={6}
          required
        />
      </label>

      {error ? (
        <div className="rounded-2xl border border-rose-400/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      ) : null}

      <button
        className="w-full rounded-2xl bg-emerald-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:bg-emerald-200"
        disabled={loading}
        type="submit"
      >
        {loading ? 'Please wait...' : isSignup ? 'Create account' : 'Sign in'}
      </button>
    </form>
  );
};

export default AuthForm;
