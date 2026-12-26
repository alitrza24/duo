import { useEffect, useState } from 'react'

export function usePageNavigation() {
  const [activePage, setActivePage] = useState('home')
  const [selectedMemoryId, setSelectedMemoryId] = useState(null)

  useEffect(() => {
    if (activePage === 'memories' && selectedMemoryId !== null) {
      document
        .getElementById(`memory-${selectedMemoryId}`)
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })
    }

    if (activePage !== 'memories') {
      setSelectedMemoryId(null)
    }
  }, [activePage, selectedMemoryId])

  return {
    activePage,
    setActivePage,
    selectedMemoryId,
    setSelectedMemoryId,
  }
}