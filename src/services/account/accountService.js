
import { supabase } from '../../lib/supabase/client.js'

export async function getAccountState() {
  if (!supabase) {
    throw new Error('Supabase client is not configured.')
  }

  const { data, error } = await supabase.rpc(
    'get_my_account_state'
  )

  if (error) {
    throw error
  }

  const account = data?.[0]

  if (!account) {
    throw new Error('Account state was not returned.')
  }

  return {
    accountStatus: account.account_status,
    coupleId: account.couple_id,
  }
}
