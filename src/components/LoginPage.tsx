import { useState, type FormEvent } from 'react'
import { useAuth } from '../auth/AuthContext'
import './LoginPage.css'

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function LoginPage() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [formError, setFormError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: typeof errors = {}
    if (!email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!isValidEmail(email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!password) {
      nextErrors.password = 'Enter your password.'
    } else if (password.length < 6) {
      nextErrors.password = 'Use at least 6 characters.'
    }

    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length > 0) return

    setLoading(true)
    try {
      await login(email.trim(), password)
    } catch {
      setFormError('We couldn’t sign you in. Check your details and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-brand" aria-label="Northstar">
          <span className="login-brand-mark" aria-hidden="true">
            N
          </span>
          <span>northstar</span>
        </div>

        <div className="login-heading">
          <p className="login-eyebrow">WELCOME BACK</p>
          <h1 id="login-title">Sign in to your account</h1>
          <p className="login-subtitle">
            Pick up right where you left off.
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate aria-busy={loading}>
          <div className="login-field">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                if (errors.email) setErrors((current) => ({ ...current, email: undefined }))
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              required
            />
            {errors.email && (
              <p className="login-field-error" id="login-email-error">
                {errors.email}
              </p>
            )}
          </div>

          <div className="login-field">
            <div className="login-label-row">
              <label htmlFor="login-password">Password</label>
              <a className="login-text-link" href="#forgot-password">
                Forgot password?
              </a>
            </div>
            <div className="login-password-wrap">
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  if (errors.password) setErrors((current) => ({ ...current, password: undefined }))
                }}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'login-password-error' : undefined}
                required
              />
              <button
                className="login-password-toggle"
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && (
              <p className="login-field-error" id="login-password-error">
                {errors.password}
              </p>
            )}
          </div>

          {formError && (
            <p className="login-form-error" role="alert">
              {formError}
            </p>
          )}

          <button className="login-submit" type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="login-spinner" aria-hidden="true" />
                Signing in…
              </>
            ) : (
              'Sign in'
            )}
          </button>
        </form>

        <p className="login-signup">
          New to Northstar? <a href="#create-account">Create an account</a>
        </p>
        <p className="login-security">
          <svg aria-hidden="true" viewBox="0 0 16 16" focusable="false">
            <path d="M8 1.5 2.5 3.7v3.8c0 3.1 2.2 5.8 5.5 7 3.3-1.2 5.5-3.9 5.5-7V3.7L8 1.5Zm0 2 3.5 1.4v2.6c0 2.1-1.4 4.1-3.5 5.1-2.1-1-3.5-3-3.5-5.1V4.9L8 3.5Z" />
          </svg>
          Your data is encrypted and secure
        </p>
      </section>
    </main>
  )
}

export default LoginPage
