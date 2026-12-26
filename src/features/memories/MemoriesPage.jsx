import { useOutletContext } from 'react-router-dom'

function MemoriesPage() {
  const {
    setActivePage,
    isEditing,
    setIsEditing,
    memories,
    setMemories,
    memoryTitle,
    setMemoryTitle,
    memoryDescription,
    setMemoryDescription,
    memoryDate,
    setMemoryDate,
    memoryImage,
    setMemoryImage,
    editingMemoryId,
    setEditingMemoryId,
  } = useOutletContext()

  return (
    <>
      <section className="welcome-section">
        <h1>خاطرات ما 📸</h1>
        <p>لحظه‌هایی که ارزش نگه داشتن دارند.</p>
        <button
          className="memory-edit"
          onClick={() => setActivePage('space')}
        >
          بازگشت به فضای مشترک ♡
        </button>
      </section>

      <section className="duo-card">
        <h2>{isEditing ? 'ویرایش خاطره' : 'ثبت یک خاطره جدید'}</h2>

        <form
          id="memory-form"
          className="memory-form"
          onSubmit={(event) => {
            event.preventDefault()

            if (!memoryTitle.trim() || !memoryDate) return

            if (isEditing) {
              setMemories((previousMemories) =>
                previousMemories.map((memory) =>
                  memory.id === editingMemoryId
                    ? {
                        ...memory,
                        title: memoryTitle,
                        description: memoryDescription,
                        date: memoryDate,
                        image: memoryImage || memory.image,
                      }
                    : memory
                )
              )
            } else {
              setMemories((previousMemories) => [
                ...previousMemories,
                {
                  id: Date.now(),
                  title: memoryTitle,
                  description: memoryDescription,
                  date: memoryDate,
                  image: memoryImage,
                },
              ])
            }

            setMemoryTitle('')
            setMemoryDescription('')
            setMemoryDate('')
            setMemoryImage(null)
            setEditingMemoryId(null)
            setIsEditing(false)
          }}
        >
          <label htmlFor="memory-title">عنوان خاطره</label>
          <input
            id="memory-title"
            value={memoryTitle}
            onChange={(event) => setMemoryTitle(event.target.value)}
            placeholder="مثلاً اولین فیلمی که با هم دیدیم"
            required
          />

          <label htmlFor="memory-description">توضیحات</label>
          <textarea
            id="memory-description"
            value={memoryDescription}
            onChange={(event) => setMemoryDescription(event.target.value)}
            placeholder="این لحظه رو برامون توصیف کن..."
          />

          <label htmlFor="memory-date">تاریخ خاطره</label>
          <input
            id="memory-date"
            type="date"
            value={memoryDate}
            onChange={(event) => setMemoryDate(event.target.value)}
            required
          />

          <label htmlFor="memory-image">عکس خاطره</label>
          <input
            id="memory-image"
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files[0]

              if (file) {
                setMemoryImage(URL.createObjectURL(file))
              }
            }}
          />

          {memoryImage && (
            <img
              src={memoryImage}
              alt="پیش‌نمایش خاطره"
              className="memory-preview"
            />
          )}

          <button type="submit" className="memory-submit">
            {isEditing ? 'ذخیره تغییرات ♡' : 'ثبت خاطره ♡'}
          </button>

          {isEditing && (
            <button
              type="button"
              className="memory-cancel"
              onClick={() => {
                setEditingMemoryId(null)
                setIsEditing(false)
                setMemoryTitle('')
                setMemoryDescription('')
                setMemoryDate('')
                setMemoryImage(null)
              }}
            >
              لغو ویرایش
            </button>
          )}
        </form>
      </section>

      <section>
        <h2 className="section-heading">آلبوم خاطرات</h2>

        {memories.length === 0 ? (
          <div className="duo-card">
            <p>🌷 هنوز خاطره‌ای ثبت نشده.</p>
          </div>
        ) : (
          <div className="memory-list">
            {memories.map((memory) => (
              <article
                className="memory-card"
                key={memory.id}
                id={`memory-${memory.id}`}
              >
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

                <button
                  className="memory-edit"
                  onClick={() => {
                    setEditingMemoryId(memory.id)
                    setIsEditing(true)
                    setMemoryTitle(memory.title)
                    setMemoryDescription(memory.description)
                    setMemoryDate(memory.date)
                    setMemoryImage(null)

                    document.getElementById('memory-form')?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'center',
                    })
                  }}
                >
                  ویرایش ✏️
                </button>

                <button
                  className="memory-delete"
                  onClick={() => {
                    const confirmed = window.confirm(
                      'آیا مطمئنی که می‌خواهی این خاطره را حذف کنی؟'
                    )

                    if (confirmed) {
                      setMemories((previousMemories) =>
                        previousMemories.filter(
                          (item) => item.id !== memory.id
                        )
                      )
                    }
                  }}
                >
                  حذف خاطره 🗑
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  )
}

export default MemoriesPage