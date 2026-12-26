
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { ROUTES } from '../../app/routes/routePaths.js'
import { updatePassword } from '../../services/auth/session.js'
import { getErrorMessage } from '../../services/api/errors.js'

function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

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

    setIsLoading(true)

    try {
      await updatePassword(password)
      setIsSubmitted(true)
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-logo">
          <span>♡</span>
          <span>DUO</span>
        </div>

        {isSubmitted ? (
          <div className="auth-heading">
            <h1>رمزت تغییر کرد ♡</h1>
            <p>
              رمز عبور جدید با موفقیت ثبت شد.
              حالا می‌تونی با رمز جدید وارد DUO بشی.
            </p>

            <Link
              to={ROUTES.LOGIN}
              className="landing-primary-button"
            >
              رفتن به صفحه ورود
            </Link>
          </div>
        ) : (
          <>
            <div className="auth-heading">
              <h1>رمز جدیدت رو انتخاب کن ♡</h1>
              <p>
                یک رمز عبور جدید برای حسابت انتخاب کن.
              </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <label htmlFor="new-password">
                رمز عبور جدید
              </label>

              <input
                id="new-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="رمز جدید"
                autoComplete="new-password"
                required
              />

              <label htmlFor="confirm-password">
                تکرار رمز عبور
              </label>

              <input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="تکرار رمز جدید"
                autoComplete="new-password"
                required
              />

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
                {isLoading ? 'در حال ثبت رمز...' : 'ثبت رمز جدید'}
              </button>
            </form>
          </>
        )}

        {!isSubmitted && (
          <p className="auth-switch">
            <Link to={ROUTES.LOGIN}>بازگشت به ورود</Link>
          </p>
        )}
      </section>
    </main>
  )
}

export default ResetPasswordPage
