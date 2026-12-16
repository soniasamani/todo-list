import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';
import styles from './LoginPage.module.css';

function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/todos';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingOn, setIsLoggingOn] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (isLoggingOn) return;

    if (!email.trim() || !password) {
      setAuthError('Please enter your email and password.');
      return;
    }

    setIsLoggingOn(true);
    setAuthError('');

    try {
      const result = await login(email.trim(), password);

      if (!result.success) {
        setAuthError(
          'Unable to log in. Please check your credentials.'
        );
      }
    } catch {
      setAuthError(
        'Something went wrong. Please try again later.'
      );
    } finally {
      setIsLoggingOn(false);
    }
  }

  return (
    <div className={styles.loginContainer}>
      <form
        className={styles.loginCard}
        onSubmit={handleSubmit}
      >
        <h2>Welcome Back</h2>

        <p className={styles.subtitle}>
          Sign in to manage your daily tasks.
        </p>

        {authError && (
          <p className={styles.error} role="alert">
            {authError}
          </p>
        )}

        <div className={styles.formGroup}>
          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="password">Password</label>

          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            maxLength={256}
            required
          />
        </div>

        <button
          type="submit"
          className={styles.loginButton}
          disabled={isLoggingOn}
        >
          {isLoggingOn ? 'Signing In...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;