import { apiRequest } from '../api/client.js'

export async function getAccountState(accessToken) {
  return apiRequest('/account/state', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
}