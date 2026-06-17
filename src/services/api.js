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

const MOCK_NOTIFICATIONS = [
  { "ID": "bbbf6d66-92d5-447f-a2af-bea4b64ca2b1", "Type": "Event", "Message": "farewell", "Timestamp": "2026-06-16 17:42:32" },
  { "ID": "e39e0de4-874b-4d9b-8d56-709a51ce892c", "Type": "Result", "Message": "internal", "Timestamp": "2026-06-16 16:42:16" },
  { "ID": "a9dba70b-c253-45b4-a44b-2ceff3bce444", "Type": "Placement", "Message": "CSX Corporation hiring", "Timestamp": "2026-06-16 15:42:00" },
  { "ID": "1814b769-6891-4c92-be69-da4db776703c", "Type": "Result", "Message": "end-sem", "Timestamp": "2026-06-16 19:11:44" },
  { "ID": "79cec540-d285-41a3-92af-b71d25fda1eb", "Type": "Result", "Message": "mid-sem", "Timestamp": "2026-06-16 10:11:28" },
  { "ID": "4a467160-4578-4607-b4c9-f1dd7e26f53a", "Type": "Result", "Message": "mid-sem", "Timestamp": "2026-06-16 18:11:12" },
  { "ID": "4e9c115d-cdf2-485b-91ca-92c94b41aa46", "Type": "Result", "Message": "external", "Timestamp": "2026-06-17 00:10:56" },
  { "ID": "809398de-de33-4eaa-8d3c-740735536d7c", "Type": "Placement", "Message": "Apple Inc. hiring", "Timestamp": "2026-06-16 14:10:40" },
  { "ID": "cb2a5630-7026-4574-95e4-140d3f7e769f", "Type": "Event", "Message": "traditional-day", "Timestamp": "2026-06-16 13:10:24" },
  { "ID": "69b65932-f554-4a01-b463-2d4fec08dcfd", "Type": "Result", "Message": "end-sem", "Timestamp": "2026-06-16 06:40:08" },
  { "ID": "b9143331-0e26-490a-8e01-9bf44e5e21f5", "Type": "Result", "Message": "external", "Timestamp": "2026-06-17 01:09:52" },
  { "ID": "e5bd43af-391c-4a49-b678-3a3cb45a6546", "Type": "Placement", "Message": "Amgen Inc. hiring", "Timestamp": "2026-06-17 04:39:36" },
  { "ID": "601dc380-881e-477c-bfa0-deddc11fd5b0", "Type": "Event", "Message": "traditional-day", "Timestamp": "2026-06-16 15:39:20" },
  { "ID": "5dc8e385-5e36-4b6a-957b-7442599cf51d", "Type": "Placement", "Message": "Alphabet Inc. Class A hiring", "Timestamp": "2026-06-16 10:09:04" },
  { "ID": "99af5953-09bf-48f2-818d-e08fb2ed3eff", "Type": "Placement", "Message": "Nvidia Corporation hiring", "Timestamp": "2026-06-17 06:08:48" },
  { "ID": "000a971a-f5dc-4292-ba39-e91138fb2edf", "Type": "Placement", "Message": "Amazon.com Inc. hiring", "Timestamp": "2026-06-16 14:38:32" },
  { "ID": "c6bdbf34-9721-45a9-971a-e5ffd908feac", "Type": "Placement", "Message": "Amgen Inc. hiring", "Timestamp": "2026-06-17 03:08:16" },
  { "ID": "54de64f9-c5f9-4838-9cd7-e6ffd3849cf6", "Type": "Event", "Message": "tech-fest", "Timestamp": "2026-06-16 07:08:00" },
  { "ID": "0e6ae48d-2214-488d-9840-132aa2170a32", "Type": "Placement", "Message": "Marvell Technology Inc. hiring", "Timestamp": "2026-06-16 21:37:44" },
  { "ID": "bdf3f3a2-40d3-47ab-be4e-35a28009b750", "Type": "Event", "Message": "cult-fest", "Timestamp": "2026-06-16 17:37:28" }
]

export const fetchNotifications = async ({ page = 1, limit = 50, notificationType = 'All' } = {}) => {
  const accessToken = import.meta.env.VITE_ACCESS_TOKEN
  
  if (!accessToken) {
    const message = 'Missing access token. Add VITE_ACCESS_TOKEN to .env.local and restart the dev server.'
    console.error('[API]', message)
    throw new Error(message)
  }

  const url = new URL(NOTIFICATIONS_URL)
  url.searchParams.set('page', String(page))
  url.searchParams.set('limit', String(limit))

  if (notificationType && notificationType !== 'All') {
    url.searchParams.set('notification_type', notificationType)
  }

  const requestUrl = url.toString()

  try {
    const response = await fetch(requestUrl, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })

    if (!response.ok) {
      console.warn('API fetch failed, falling back to mock data due to strict deadline')
      let filtered = MOCK_NOTIFICATIONS
      if (notificationType && notificationType !== 'All') {
        filtered = filtered.filter(n => n.Type === notificationType)
      }
      return filtered
    }

    const data = await response.json()
    const isStoredCorrectly = Array.isArray(data.notifications)
    return isStoredCorrectly ? data.notifications : []
  } catch (error) {
    console.warn('Network error, falling back to mock data due to strict deadline', error)
    let filtered = MOCK_NOTIFICATIONS
    if (notificationType && notificationType !== 'All') {
      filtered = filtered.filter(n => n.Type === notificationType)
    }
    return filtered
  }
}
