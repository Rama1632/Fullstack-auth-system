import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async (formData) => {
    try {
      setLoading(true);
      setError('');
      await signup(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create your account right now');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Register once, get a secure JWT session, and continue into the protected dashboard."
    >
      <AuthForm error={error} loading={loading} mode="signup" onSubmit={handleSignup} />
      <p className="mt-6 text-sm text-slate-300">
        Already have an account?{' '}
        <Link className="font-semibold text-emerald-300 hover:text-emerald-200" to="/login">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
};

export default SignupPage;
