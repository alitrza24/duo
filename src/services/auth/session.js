import { supabase } from '../../lib/supabase/client.js'
import { ApiError } from '../api/errors.js'

function getSupabaseClient() {
  if (!supabase) {
    throw new ApiError(
      'Supabase is not configured.',
      null,
      'CONFIG_ERROR'
    )
  }

  return supabase
}

export async function getSession() {
  const client = getSupabaseClient()

  const { data, error } = await client.auth.getSession()

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'SESSION_ERROR'
    )
  }

  return data.session
}

export function onSessionChange(callback) {
  const client = getSupabaseClient()

  const { data } = client.auth.onAuthStateChange(
    (event, session) => {
      callback(event, session)
    }
  )

  return () => data.subscription.unsubscribe()
}

export async function signOut() {
  const client = getSupabaseClient()

  const { error } = await client.auth.signOut()

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'SIGN_OUT_ERROR'
    )
  }
}

export async function signUp(email, password, displayName) {
  const client = getSupabaseClient()

  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: displayName,
      },
    },
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'SIGN_UP_ERROR'
    )
  }

  return data
}

export async function signIn(email, password) {
  const client = getSupabaseClient()

  const { data, error } = await client.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'SIGN_IN_ERROR'
    )
  }

  return data
}

export async function resetPasswordForEmail(email) {
  const client = getSupabaseClient()

  const { error } = await client.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  })

  if (error) {
    throw new ApiError(error.message, null, 'RESET_PASSWORD_ERROR')
  }
}

export async function updatePassword(newPassword) {
  const client = getSupabaseClient()

  const { error } = await client.auth.updateUser({
    password: newPassword,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'UPDATE_PASSWORD_ERROR'
    )
  }
}