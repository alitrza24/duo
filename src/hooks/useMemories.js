import { useState } from 'react'

export function useMemories() {
  const [memories, setMemories] = useState([])
  const [memoryTitle, setMemoryTitle] = useState('')
  const [memoryDescription, setMemoryDescription] = useState('')
  const [memoryDate, setMemoryDate] = useState('')
  const [memoryImage, setMemoryImage] = useState(null)
  const [editingMemoryId, setEditingMemoryId] = useState(null)
  const [isEditing, setIsEditing] = useState(false)

  return {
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
    isEditing,
    setIsEditing,
  }
}