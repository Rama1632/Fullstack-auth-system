const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/65 shadow-glow backdrop-blur xl:grid-cols-[1.1fr_0.9fr]">
        <div className="relative hidden overflow-hidden bg-emerald-500/10 xl:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.35),transparent_30%),radial-gradient(circle_at_80%_15%,rgba(14,165,233,0.28),transparent_22%),linear-gradient(180deg,rgba(15,23,42,0.1),rgba(2,6,23,0.75))]" />
          <div className="relative flex h-full flex-col justify-between p-12">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-emerald-200/80">
                Secure Access
              </p>
              <h1 className="mt-6 max-w-md font-display text-5xl leading-tight text-white">
                Ship authentication that already feels production-ready.
              </h1>
            </div>
            <div className="max-w-md space-y-4 text-slate-200/85">
              <p className="text-lg">
                JWT sessions, password hashing, protected routes, and clean UI flows built into
                one focused starter.
              </p>
              <p className="text-sm text-slate-300/70">
                React + Tailwind on the frontend. Express + Sequelize + MySQL on the backend.
              </p>
            </div>
          </div>
        </div>
        <div className="p-6 sm:p-10 lg:p-14">
          <div className="mx-auto max-w-md">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">Auth System</p>
            <h2 className="mt-4 font-display text-4xl text-white">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">{subtitle}</p>
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
