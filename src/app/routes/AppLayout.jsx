import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

import Header from '../../components/layout/Header.jsx'
import BottomNav from '../../components/navigation/BottomNav.jsx'

import { ROUTES } from './routePaths.js'

import { useMemories } from '../../hooks/useMemories.js'
import { useSharedSpace } from '../../hooks/useSharedSpace.js'
import { useGames } from '../../hooks/useGames.js'

export default function AppLayout() {
  const navigate = useNavigate()

  const [selectedMemoryId, setSelectedMemoryId] = useState(null)

  const memoriesState = useMemories()
  const sharedSpaceState = useSharedSpace()
  const gamesState = useGames()

  function setActivePage(page) {
    const route = page === 'space'
      ? ROUTES.SHARED_SPACE
      : ROUTES[page.toUpperCase()]

    if (route) {
      navigate(route)
    }
  }

  const pageContext = {
    ...memoriesState,
    ...sharedSpaceState,
    ...gamesState,
    selectedMemoryId,
    setSelectedMemoryId,
    setActivePage,
  }

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <Outlet context={pageContext} />
      </main>

      <BottomNav />
    </div>
  )
}