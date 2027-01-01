
import { useEffect, useState } from 'react'

import { supabase } from '../lib/supabase/client.js'
import { useAccount } from '../app/providers/AccountProvider.jsx'

export function useSharedSpace() {
  const { coupleId, isLoading: isAccountLoading } = useAccount()

  const [spaceName, setSpaceName] = useState('دنیای دونفره ما')
  const [spaceDescription, setSpaceDescription] = useState(
    'یک جای خصوصی برای ساختن خاطرات مشترک.'
  )
  const [spaceDate, setSpaceDate] = useState('')
  const [isEditingSpace, setIsEditingSpace] = useState(false)
  const [spaceCoverImage, setSpaceCoverImage] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function loadSharedSpace() {
      if (isAccountLoading) return

      if (!coupleId) {
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setError(null)

      try {
        const { data, error } = await supabase
          .from('couple_spaces')
          .select('title, description, cover_path, start_date')
          .eq('couple_id', coupleId)
          .maybeSingle()

        if (error) throw error

        if (isMounted && data) {
          setSpaceName(data.title || 'دنیای دونفره ما')
          setSpaceDescription(
            data.description || 'یک جای خصوصی برای ساختن خاطرات مشترک.'
          )
          setSpaceDate(data.start_date || '')
          setSpaceCoverImage(data.cover_path || null)
        }
      } catch (error) {
        if (isMounted) {
          setError(error.message || 'دریافت فضای مشترک ناموفق بود.')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadSharedSpace()

    return () => {
      isMounted = false
    }
  }, [coupleId, isAccountLoading])

  async function saveSharedSpace() {
    if (!coupleId) {
      throw new Error('فضای مشترک معتبری پیدا نشد.')
    }

    setIsSaving(true)
    setError(null)

    try {
      const { error } = await supabase
        .from('couple_spaces')
        .upsert(
          {
            couple_id: coupleId,
            title: spaceName.trim(),
            description: spaceDescription.trim(),
            start_date: spaceDate || null,
          },
          {
            onConflict: 'couple_id',
          }
        )

      if (error) throw error
    } catch (error) {
      setError(error.message || 'ذخیره تغییرات ناموفق بود.')
      throw error
    } finally {
      setIsSaving(false)
    }
  }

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
    isLoading,
    isSaving,
    error,
    saveSharedSpace,
  }
}
