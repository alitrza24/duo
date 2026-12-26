import { ApiError } from './errors.js'

const API_BASE_URL = import.meta.env.VITE_API_URL

export async function apiRequest(path, options = {}) {
  if (!API_BASE_URL) {
    throw new ApiError('API URL is not configured.', null, 'CONFIG_ERROR')
  }

  let response

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })
  } catch (error) {
    throw new ApiError(
      'ارتباط با سرور برقرار نشد.',
      null,
      'NETWORK_ERROR'
    )
  }

  if (!response.ok) {
    throw new ApiError(
      `API Error: ${response.status}`,
      response.status,
      'HTTP_ERROR'
    )
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}