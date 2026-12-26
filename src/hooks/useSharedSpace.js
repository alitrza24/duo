import { useState } from 'react'

export function useSharedSpace() {
  const [spaceName, setSpaceName] = useState('دنیای دونفره ما')
  const [spaceDescription, setSpaceDescription] = useState(
    'یک جای خصوصی برای ساختن خاطرات مشترک.'
  )
  const [spaceDate, setSpaceDate] = useState('')
  const [isEditingSpace, setIsEditingSpace] = useState(false)
  const [spaceCoverImage, setSpaceCoverImage] = useState(null)

  return {
    spaceName,
    setSpaceName,
    spaceDescription,
    setSpaceDescription,
    spaceDate,
    setSpaceDate,
    isEditingSpace,
    setIsEditingSpace,
    spaceCoverImage,
    setSpaceCoverImage,
  }
}