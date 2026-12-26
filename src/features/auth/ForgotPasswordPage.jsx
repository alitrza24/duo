
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { ROUTES } from '../../app/routes/routePaths.js'
import { resetPasswordForEmail } from '../../services/auth/session.js'
import { getErrorMessage } from '../../services/api/errors.js'

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    setErrorMessage('')
    setIsLoading(true)

    try {
      await resetPasswordForEmail(email)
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
            <h1>ایمیلت رو بررسی کن ♡</h1>
            <p>
              اگر حسابی با این ایمیل وجود داشته باشه،
              لینک بازیابی رمز برات ارسال می‌شه.
            </p>
          </div>
        ) : (
          <>
            <div className="auth-heading">
              <h1>بازیابی رمز عبور</h1>
              <p>
                ایمیل حسابت رو وارد کن تا لینک بازیابی رمز رو برات بفرستیم.
              </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <label htmlFor="forgot-email">ایمیل</label>

              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="example@email.com"
                autoComplete="email"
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
                {isLoading ? 'در حال ارسال...' : 'ارسال لینک بازیابی'}
              </button>
            </form>
          </>
        )}

        <p className="auth-switch">
          <Link to={ROUTES.LOGIN}>برگرد به صفحه ورود</Link>
        </p>
      </section>
    </main>
  )
}

export default ForgotPasswordPage
