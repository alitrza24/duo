
import { supabase } from '../../lib/supabase/client.js'

function getClient() {
  if (!supabase) {
    throw new Error('Supabase client is not configured.')
  }

  return supabase
}

async function hashToken(token) {
  const encoded = new TextEncoder().encode(token)

  const hashBuffer = await crypto.subtle.digest(
    'SHA-256',
    encoded
  )

  return Array.from(new Uint8Array(hashBuffer))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

export async function createInvitation() {
  const { data, error } = await getClient().rpc(
    'create_invitation'
  )

  if (error) throw error

  return data
}

export async function getMyInvitation() {
  const { data, error } = await getClient().rpc(
    'get_my_invitation'
  )

  if (error) throw error

  return data
}

export async function getInvitationPreview(token) {
  const { data, error } = await getClient().rpc(
    'get_invitation_preview',
    { p_token: token }
  )

  if (error) throw error

  return data
}

export async function acceptInvitation(token) {
  const tokenHash = await hashToken(token)

  const { data, error } = await getClient().rpc(
    'accept_invitation',
    { p_token_hash: tokenHash }
  )

  if (error) throw error

  return data
}

export async function rejectInvitation(token) {
  const tokenHash = await hashToken(token)

  const { data, error } = await getClient().rpc(
    'reject_invitation',
    { p_token_hash: tokenHash }
  )

  if (error) throw error

  return data
}

export async function cancelInvitation(token) {
  const tokenHash = await hashToken(token)

  const { data, error } = await getClient().rpc(
    'cancel_invitation',
    { p_token_hash: tokenHash }
  )

  if (error) throw error

  return data
}
