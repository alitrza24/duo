import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ROUTES } from '../../app/routes/routePaths.js'
import { signUp } from '../../services/auth/session.js'
import { getErrorMessage } from '../../services/api/errors.js'

function RegisterPage() {
  const location = useLocation()
  const returnTo = location.state?.from || ROUTES.HOME
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    setErrorMessage('')

    if (password !== confirmPassword) {
      setErrorMessage('رمز عبور و تکرار آن یکسان نیستند.')
      return
    }

    if (!acceptedTerms) {
      setErrorMessage('برای ادامه باید قوانین را بپذیری.')
      return
    }

    setIsLoading(true)

    try {
      await signUp(email, password, displayName.trim())
      setIsSubmitted(true)
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <div className="auth-logo">
            <span>♡</span>
            <span>DUO</span>
          </div>

          <div className="auth-heading">
            <h1>ایمیلت رو بررسی کن 📩</h1>
            <p>
              لینک تأیید حساب به آدرس زیر ارسال شده:
            </p>
            <strong>{email}</strong>
            <p>
              بعد از تأیید ایمیل می‌تونی فرایند راه‌اندازی DUO رو ادامه بدی.
            </p>
            <p>
              بعد از تأیید ایمیل، وارد حساب شو و به دعوت‌نامه برگرد.
            </p>

            <Link
              to={ROUTES.LOGIN}
              state={{ from: returnTo }}
              className="landing-primary-button"
            >
              ورود به حساب
            </Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-logo">
          <span>♡</span>
          <span>DUO</span>
        </div>

        <div className="auth-heading">
          <h1>به دنیای DUO خوش اومدی</h1>
          <p>برای ساخت فضای دونفره‌ات، اول حساب خودت رو بساز.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="display-name">نام نمایشی</label>
          <input
            id="display-name"
            type="text"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            placeholder="اسمت رو وارد کن"
            autoComplete="name"
            required
          />

          <label htmlFor="register-email">ایمیل</label>
          <input
            id="register-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="example@email.com"
            autoComplete="email"
            required
          />

          <label htmlFor="register-password">رمز عبور</label>
          <input
            id="register-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="حداقل ۸ کاراکتر"
            autoComplete="new-password"
            minLength={8}
            required
          />

          <label htmlFor="confirm-password">تکرار رمز عبور</label>
          <input
            id="confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="رمز عبورت رو دوباره وارد کن"
            autoComplete="new-password"
            minLength={8}
            required
          />

          <label className="auth-terms">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
            />
            <span>
              قوانین استفاده و حریم خصوصی DUO رو می‌پذیرم.
            </span>
          </label>

          {errorMessage && (
            <p className="auth-error" role="alert">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={isLoading}
          >
            {isLoading ? 'در حال ساخت حساب...' : 'ساخت حساب ♡'}
          </button>
        </form>

        <p className="auth-switch">
          قبلاً حساب ساختی؟{' '}
          <Link to={ROUTES.LOGIN}>وارد شو</Link>
        </p>
      </section>
    </main>
  )
}

export default RegisterPage