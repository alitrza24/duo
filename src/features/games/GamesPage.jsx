import { useOutletContext } from 'react-router-dom'
import { categories } from '../../constants/game.js'

function GamesPage() {
  const {
    activeCategory,
    setActiveCategory,
    filteredGames,
  } = useOutletContext()

  return (
    <>
      <section className="welcome-section">
        <h1>بازی‌های دونفره 🎮</h1>
        <p>کدام بازی را امروز امتحان می‌کنید؟</p>
      </section>

      <div className="category-list">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`category-button ${
              activeCategory === category.id ? 'selected' : ''
            }`}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="games-grid">
        {filteredGames.map((game) => (
          <button className="game-card" key={game.id}>
            <span className="game-icon">{game.icon}</span>
            <strong>{game.name}</strong>
            <span>{game.description}</span>
          </button>
        ))}
      </div>
    </>
  )
}

export default GamesPage