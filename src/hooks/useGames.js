import { useState } from 'react'
import { games } from '../constants/game.js'

export function useGames() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredGames =
    activeCategory === 'all'
      ? games
      : games.filter((game) => game.category === activeCategory)

  return {
    activeCategory,
    setActiveCategory,
    filteredGames,
  }
}