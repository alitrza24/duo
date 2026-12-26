import { Link } from 'react-router-dom'
import { ROUTES } from '../../app/routes/routePaths.js'

function WelcomePage() {
  return (
    <main className="landing-page">
      <header className="landing-header">
        <div className="landing-logo">
          <span>♡</span>
          <span>DUO</span>
        </div>

        <nav className="landing-nav">
          <Link to={ROUTES.LOGIN}>ورود</Link>
          <Link to={ROUTES.REGISTER} className="landing-nav-button">
            ساخت حساب
          </Link>
        </nav>
      </header>

      <section className="landing-hero">
        <div className="landing-hero-content">
          <span className="landing-eyebrow">
            A LITTLE WORLD FOR TWO
          </span>

          <h1>
            بعضی دنیاها،
            <br />
            فقط برای <span>دو نفر</span> ساخته می‌شن.
          </h1>

          <p>
            یک فضای خصوصی برای ساختن خاطره‌ها،
            بازی کردن، تماشا کردن و نزدیک‌تر ماندن؛
            حتی وقتی از هم دورید.
          </p>

          <div className="landing-actions">
            <Link to={ROUTES.REGISTER} className="landing-primary-button">
              دنیای دونفره‌ات رو بساز ♡
            </Link>

            <Link to={ROUTES.LOGIN} className="landing-secondary-button">
              قبلاً حساب ساختی؟
            </Link>
          </div>
        </div>

        <div className="landing-hero-visual">
          <div className="landing-visual-card">
            <span className="landing-visual-heart">♡</span>
            <span className="landing-visual-title">our little world</span>
            <span className="landing-visual-subtitle">
              made of little moments
            </span>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        DUO — A private space for two.
      </footer>
    </main>
  )
}

export default WelcomePage