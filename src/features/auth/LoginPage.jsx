import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ROUTES } from '../../app/routes/routePaths.js'
import { signIn } from '../../services/auth/session.js'
import { getErrorMessage } from '../../services/api/errors.js'

function LoginPage() {
    const location = useLocation()
    const returnTo = location.state?.from || ROUTES.HOME
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const [isSubmitted, setIsSubmitted] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setErrorMessage('')
        setIsLoading(true)

        try {
            await signIn(email, password)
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

                <div className="auth-heading">
                    <h1>دوباره خوش اومدی ♡</h1>
                    <p>
                        برای ورود به دنیای دونفره‌ات، اطلاعات حسابت رو وارد کن.
                    </p>
                </div>

                {isSubmitted ? (
                    <div className="auth-heading">
                        <h1>ورود موفق بود ♡</h1>
                        <p>حسابت با موفقیت وارد شد.</p>
                        <Link to={returnTo} className="landing-primary-button">
                            ادامه
                        </Link>
                    </div>
                ) : (
                    <form className="auth-form" onSubmit={handleSubmit}>
                        <label htmlFor="login-email">ایمیل</label>
                        <input
                            id="login-email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="example@email.com"
                            autoComplete="email"
                            required
                        />

                        <label htmlFor="login-password">رمز عبور</label>
                        <input
                            id="login-password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="رمز عبورت رو وارد کن"
                            autoComplete="current-password"
                            required
                        />

                        <div className="auth-forgot">
                            <Link to={ROUTES.FORGOT_PASSWORD}>
                                فراموشی رمز عبور
                            </Link>
                        </div>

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
                            {isLoading ? 'در حال ورود...' : 'ورود به DUO ♡'}
                        </button>
                    </form>
                )}

                {!isSubmitted && (
                    <p className="auth-switch">
                        هنوز حساب نداری؟{' '}
                        <Link to={ROUTES.REGISTER}>ثبت‌نام کن</Link>
                    </p>
                )}
            </section>
        </main>
    )
}

export default LoginPage