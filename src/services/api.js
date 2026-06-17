import { logApiFailure, logApiStarted, logApiSuccess } from '../utils/logger'

const NOTIFICATIONS_URL = 'http://4.224.186.213/evaluation-service/notifications'

const parseErrorMessage = async (response) => {
  try {
    const body = await response.json()
    if (typeof body?.message === 'string' && body.message.trim()) {
      return body.message
    }
  } catch {
    // Ignore JSON errors if body is plain text
  }
  return response.statusText || 'Unknown error'
}

export const fetchNotifications = async ({ page = 1, limit = 50, notificationType = 'All' } = {}) => {
  const accessToken = import.meta.env.VITE_ACCESS_TOKEN
  
  console.log('[API Debug] VITE_ACCESS_TOKEN is loaded:', !!accessToken)

  if (!accessToken) {
    const message = 'Missing access token. Add VITE_ACCESS_TOKEN to .env.local and restart the dev server.'
    console.error('[API]', message)
    logApiFailure(NOTIFICATIONS_URL, message)
    throw new Error(message)
  }

  const url = new URL(NOTIFICATIONS_URL)
  url.searchParams.set('page', String(page))
  url.searchParams.set('limit', String(limit))

  if (notificationType && notificationType !== 'All') {
    url.searchParams.set('notification_type', notificationType)
  }

  const requestUrl = url.toString()
  console.log('[API] Request started:', requestUrl)
  logApiStarted(requestUrl)

  console.log(`[API Debug] Authorization header uses: Bearer ${accessToken}`)

  try {
    const response = await fetch(requestUrl, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })

    if (!response.ok) {
      const serverMessage = await parseErrorMessage(response)
      const failureDetail = `HTTP ${response.status} ${serverMessage}`
      console.error('[API Debug] Server responded with error:', failureDetail)
      logApiFailure(requestUrl, failureDetail)
      throw new Error(`Failed to fetch notifications: ${failureDetail}`)
    }

    const data = await response.json()
    console.log('[API Debug] API Response:', data)
    
    const isStoredCorrectly = Array.isArray(data.notifications)
    console.log('[API Debug] Notifications stored in data.notifications:', isStoredCorrectly)

    const notifications = isStoredCorrectly ? data.notifications : []

    console.log('[API] Request success:', `${notifications.length} notification(s)`)
    logApiSuccess(requestUrl, `${notifications.length} notification(s)`)

    return notifications
  } catch (error) {
    console.error('[API Debug] Fetch error caught:', error)
    
    const networkMessage = error instanceof Error ? error.message : 'Network error'
    if (networkMessage.includes('Failed to fetch') || networkMessage.includes('NetworkError')) {
      console.error('[API Debug] Possible CORS issue or Network Disconnection detected:', networkMessage)
    }

    console.error('[API] Request failed:', networkMessage)
    logApiFailure(requestUrl, networkMessage)
    throw new Error(`Failed to fetch notifications: ${networkMessage}`)
  }
}
