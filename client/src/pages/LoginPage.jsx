import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (formData) => {
    try {
      setLoading(true);
      setError('');
      await login(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to login right now');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in with your email and password to access the protected dashboard."
    >
      <AuthForm error={error} loading={loading} mode="login" onSubmit={handleLogin} />
      <p className="mt-6 text-sm text-slate-300">
        Need an account?{' '}
        <Link className="font-semibold text-emerald-300 hover:text-emerald-200" to="/signup">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
