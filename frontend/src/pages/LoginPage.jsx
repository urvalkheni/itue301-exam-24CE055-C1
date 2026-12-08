import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const [registering, setRegistering] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);
  const submitting = useRef(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;

    const { name, email, password, phone } = event.currentTarget.elements;
    const invalid = [
      registering && !name.value.trim() && [name, 'Enter your name.'],
      !email.value.trim() && [email, 'Enter your registered email address.'],
      email.validity.typeMismatch && [email, 'Enter a valid email address.'],
      !password.value && [password, 'Enter your password.'],
      registering && password.value.length < 6 && [password, 'Use at least 6 characters for your password.'],
    ].find(Boolean);

    if (invalid) {
      const [field, message] = invalid;
      setError({ field: field.name, message });
      field.focus();
      return;
    }

    const credentials = { email: email.value.trim(), password: password.value };
    submitting.current = true;
    setPending(true);
    setError(null);

    try {
      if (registering) {
        await apiRequest('/auth/register', {
          method: 'POST',
          body: { ...credentials, name: name.value.trim(), phone: phone.value.trim() },
          signal: AbortSignal.timeout(10000),
        });
        setRegistering(false);
      }

      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: credentials,
        signal: AbortSignal.timeout(10000),
      });

      if (!data?.customer || !data.token) {
        throw new Error('The SwiftParcel API returned an unexpected response. Check the API URL.');
      }
      login(data.customer, data.token);
      navigate(data.customer.role === 'agent' ? '/agent' : '/my-parcels', { replace: true });
    } catch (err) {
      const apiUnavailable = err instanceof TypeError || err.name === 'TimeoutError';
      setError({
        message: apiUnavailable
          ? 'Could not reach the SwiftParcel API. Check that the backend is running and try again.'
          : err.message || 'Authentication failed. Please try again.',
      });
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  const fieldError = (field) => error?.field === field ? {
    'aria-invalid': true,
    'aria-errormessage': 'auth-error',
  } : {};

  return (
    <section className="card auth-card" aria-labelledby="auth-title">
      <h1 id="auth-title">{registering ? 'Create Customer Account' : 'Sign In to SwiftParcel'}</h1>
      <p className="muted">{registering ? 'Register to book and track parcels.' : 'Use the email and password you registered with.'}</p>

      <form onSubmit={handleSubmit} className="form-stack" noValidate aria-busy={pending}>
        {error && <p id="auth-error" className="error-text" role="alert">{error.message}</p>}
        <fieldset className="form-fields" disabled={pending}>
          {registering && (
            <>
              <label>
                Full Name
                <input name="name" autoComplete="name" required {...fieldError('name')} />
              </label>
              <label>
                Phone (optional)
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
            </>
          )}
          <label>
            Email
            <input name="email" type="email" autoComplete="username" required {...fieldError('email')} />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete={registering ? 'new-password' : 'current-password'}
              required
              minLength={registering ? 6 : undefined}
              {...fieldError('password')}
            />
          </label>
        </fieldset>
        <button type="submit" className="btn-primary" disabled={pending}>
          {pending ? 'Please wait…' : registering ? 'Register' : 'Login'}
        </button>
      </form>

      <button
        type="button"
        className="btn-link auth-switch"
        disabled={pending}
        onClick={() => {
          setRegistering(!registering);
          setError(null);
        }}
      >
        {registering ? 'Already have an account? Sign in' : 'New customer? Create an account'}
      </button>
    </section>
  );
}
