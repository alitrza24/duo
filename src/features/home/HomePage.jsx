
import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { getDaysTogether } from '../../utils/date.js'
import { createInvitation } from '../../services/invitations/invitationService.js'

function HomePage() {
  const {
    accountStatus,
    setActivePage,
    spaceCoverImage,
    spaceDate,
    spaceName,
    spaceDescription,
    memories,
  } = useOutletContext()

  const [invitationLink, setInvitationLink] = useState('')
  const [isCreatingInvitation, setIsCreatingInvitation] = useState(false)
  const [invitationMessage, setInvitationMessage] = useState('')

  async function handleCreateInvitation() {
    setIsCreatingInvitation(true)
    setInvitationMessage('')

    try {
      const token = await createInvitation()

      if (!token || typeof token !== 'string') {
        throw new Error('توکن دعوت‌نامه دریافت نشد.')
      }

      const link = `${window.location.origin}${window.location.pathname}#/invite/${token}`

      setInvitationLink(link)
      setInvitationMessage('دعوت‌نامه ساخته شد! لینک رو برای پارتنرت بفرست ♡')
    } catch (error) {
      setInvitationMessage(
        error.message || 'ساخت دعوت‌نامه ناموفق بود.'
      )
    } finally {
      setIsCreatingInvitation(false)
    }
  }

  async function handleCopyInvitation() {
    try {
      await navigator.clipboard.writeText(invitationLink)
      setInvitationMessage('لینک دعوت کپی شد! ♡')
    } catch {
      setInvitationMessage(
        'کپی خودکار انجام نشد؛ لینک رو دستی کپی کن.'
      )
    }
  }

  if (accountStatus === 'new' || accountStatus === 'no_partner') {
    return (
      <>
        <section className="welcome-section">
          <h1>سلام، خوش اومدی 🌱</h1>
          <p>برای ساختن دنیای دونفره‌ات، از اینجا شروع کن.</p>
        </section>

        <section className="duo-card invite-home-card">
          <div className="invite-home-icon">♡</div>

          <h2>یه نفر رو به دنیای DUO دعوت کن!</h2>

          <p>
            با دعوت از پارتنرت، فضای مشترکتون رو بسازید،
            خاطراتتون رو ثبت کنید و لحظه‌های دونفره داشته باشید.
          </p>

          {!invitationLink ? (
            <button
              className="memory-submit invite-home-button"
              type="button"
              onClick={handleCreateInvitation}
              disabled={isCreatingInvitation}
            >
              {isCreatingInvitation
                ? 'در حال ساخت دعوت‌نامه...'
                : 'ساخت لینک دعوت ♡'}
            </button>
          ) : (
            <>
              <input
                className="invite-link-input"
                type="text"
                value={invitationLink}
                readOnly
                onFocus={(event) => event.target.select()}
              />

              <button
                className="memory-submit invite-home-button"
                type="button"
                onClick={handleCopyInvitation}
              >
                کپی لینک دعوت ♡
              </button>
            </>
          )}

          {invitationMessage && (
            <p role="status">{invitationMessage}</p>
          )}
        </section>
      </>
    )
  }

  return (
    <>
      <section className="welcome-section">
        <h1>سلام، خوش اومدی 🌱</h1>
        <p>اینجا دنیای کوچیک دونفره شماست.</p>
      </section>

      <button
        className="duo-card duo-card-button"
        onClick={() => setActivePage('space')}
      >
        {spaceCoverImage && (
          <img
            src={spaceCoverImage}
            alt="تصویر جلد فضای مشترک"
            className="space-cover-image"
          />
        )}

        {spaceDate && getDaysTogether(spaceDate) > 0 && (
          <div className="duo-date">
            ❤️ {getDaysTogether(spaceDate)} روز از شروع دنیای دونفره‌تون گذشته
          </div>
        )}

        <h2>{spaceName}</h2>
        <p>{spaceDescription}</p>

        <span className="duo-date">
          ✨ {spaceDate
            ? new Date(`${spaceDate}T00:00:00`).toLocaleDateString('fa-IR')
            : 'هنوز تاریخ شروع انتخاب نشده'}
        </span>

        <span className="duo-enter">ورود به فضای مشترک ←</span>
      </button>

      <section>
        <h2 className="section-heading">امروز چیکار کنیم؟</h2>

        <div className="quick-actions">
          <button className="action-card" onClick={() => setActivePage('games')}>
            <span className="action-icon">🎮</span>
            <strong>بازی دونفره</strong>
            <span>یه رقابت دوستانه!</span>
          </button>

          <button className="action-card" onClick={() => setActivePage('watch')}>
            <span className="action-icon">🎬</span>
            <strong>با هم تماشا کنیم</strong>
            <span>وقت فیلم دیدنه.</span>
          </button>

          <button className="action-card" onClick={() => setActivePage('memories')}>
            <span className="action-icon">📸</span>
            <strong>خاطرات ما</strong>
            <span>لحظه‌هامون رو ثبت کنیم.</span>
          </button>

          <button className="action-card" onClick={() => setActivePage('chat')}>
            <span className="action-icon">💬</span>
            <strong>گفت‌وگو</strong>
            <span>حرف‌های دونفره.</span>
          </button>
        </div>
      </section>

      <section>
        <h2 className="section-heading">آخرین خاطرات 🌷</h2>

        {memories.length === 0 ? (
          <div className="duo-card">
            <p>هنوز خاطره‌ای ثبت نشده.</p>
            <p style={{ marginTop: '10px' }}>
              اولین خاطره مشترکتون رو بسازید!
            </p>
          </div>
        ) : (
          <div className="memory-list">
            {[...memories].reverse().slice(0, 3).map((memory) => (
              <article className="memory-card" key={memory.id}>
                {memory.image && (
                  <img
                    src={memory.image}
                    alt={memory.title}
                    className="memory-image"
                  />
                )}

                <h3>{memory.title}</h3>
                <p>{memory.description || 'بدون توضیحات'}</p>
                <span>📅 {memory.date}</span>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  )
}

export default HomePage
