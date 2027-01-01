
import { useOutletContext } from 'react-router-dom'
import { getDaysTogether } from '../../utils/date.js'

function SharedSpacePage() {
  const {
    spaceCoverImage,
    spaceName,
    spaceDescription,
    spaceDate,
    memories,
    setSelectedMemoryId,
    setActivePage,
    isEditingSpace,
    setIsEditingSpace,
    setSpaceName,
    setSpaceDescription,
    setSpaceDate,
    setSpaceCoverImage,
    saveSharedSpace,
    isSaving,
    error,
  } = useOutletContext()

  async function handleSave(event) {
    event.preventDefault()

    try {
      await saveSharedSpace()
      setIsEditingSpace(false)
    } catch {
      // خطا از طریق error در رابط نمایش داده می‌شود.
    }
  }

  return (
    <>
      <section className="welcome-section">
        <h1>فضای مشترک ما ♡</h1>
        <p>دنیای کوچکی که با هم ساخته‌ایم.</p>
      </section>

      <section className="room-scene">
        <div className="room-wall">
          <div className="room-wall-content">
            {spaceCoverImage && (
              <img
                src={spaceCoverImage}
                alt="تصویر جلد فضای مشترک"
                className="room-cover-image"
              />
            )}

            <span className="room-heart">♡</span>

            <h2>{spaceName}</h2>
            <p>{spaceDescription}</p>

            <span className="duo-date">
              ✨ {spaceDate
                ? new Date(`${spaceDate}T00:00:00`).toLocaleDateString('fa-IR')
                : 'هنوز تاریخ شروع انتخاب نشده'}
            </span>

            {spaceDate && getDaysTogether(spaceDate) > 0 && (
              <div className="duo-date">
                ❤️ {getDaysTogether(spaceDate)} روز کنار هم
              </div>
            )}
          </div>
        </div>

        <div className="room-frames">
          {memories.filter((memory) => memory.image).length === 0 ? (
            <p className="room-empty">
              هنوز عکسی برای قاب‌های خاطرات ثبت نشده ♡
            </p>
          ) : (
            [...memories]
              .filter((memory) => memory.image)
              .slice(-3)
              .reverse()
              .map((memory) => (
                <article className="room-memory" key={memory.id}>
                  <button
                    className="room-frame"
                    type="button"
                    onClick={() => {
                      setSelectedMemoryId(memory.id)
                      setActivePage('memories')
                    }}
                    aria-label={`مشاهده خاطره ${memory.title}`}
                  >
                    <img src={memory.image} alt={memory.title} />
                  </button>

                  <div className="room-memory-caption">
                    <strong>{memory.title}</strong>
                    <span>{memory.date || 'بدون تاریخ'}</span>
                  </div>
                </article>
              ))
          )}
        </div>

        <div className="room-floor">
          <div className="room-floor-shadow" />
        </div>
      </section>

      <section className="space-info">
        <div className="space-heading-row">
          <h2 className="section-heading">مشخصات فضای مشترک</h2>

          <button
            className="memory-edit"
            type="button"
            onClick={() => setIsEditingSpace(!isEditingSpace)}
          >
            {isEditingSpace ? 'بستن ویرایش' : 'ویرایش ✏️'}
          </button>
        </div>

        {isEditingSpace && (
          <form className="memory-form" onSubmit={handleSave}>
            <label htmlFor="space-name">نام فضای مشترک</label>
            <input
              id="space-name"
              value={spaceName}
              onChange={(event) => setSpaceName(event.target.value)}
              required
            />

            <label htmlFor="space-description">توضیحات</label>
            <textarea
              id="space-description"
              value={spaceDescription}
              onChange={(event) => setSpaceDescription(event.target.value)}
            />

            <label htmlFor="space-date">تاریخ شروع</label>
            <input
              id="space-date"
              type="date"
              value={spaceDate}
              onChange={(event) => setSpaceDate(event.target.value)}
            />

            <label htmlFor="space-cover-image">تصویر جلد</label>
            <input
              id="space-cover-image"
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.target.files?.[0]

                if (file) {
                  setSpaceCoverImage(URL.createObjectURL(file))
                }
              }}
            />

            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="memory-submit"
              disabled={isSaving}
            >
              {isSaving ? 'در حال ذخیره...' : 'ذخیره تغییرات ♡'}
            </button>
          </form>
        )}

        <div className="space-info-card">
          <span>♡</span>
          <div>
            <strong>نام فضای مشترک</strong>
            <p>{spaceName}</p>
          </div>
        </div>

        <div className="space-info-card">
          <span>📅</span>
          <div>
            <strong>تاریخ شروع</strong>
            <p>
              {spaceDate
                ? new Date(`${spaceDate}T00:00:00`).toLocaleDateString('fa-IR')
                : 'هنوز انتخاب نشده'}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default SharedSpacePage
