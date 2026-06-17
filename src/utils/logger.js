const LOG_API_URL = 'http://20.244.186.213/evaluation-service/logs'

const ALLOWED_STACKS = ['frontend', 'backend']
const ALLOWED_LEVELS = ['debug', 'info', 'warn', 'error', 'fatal']

const getAccessToken = () => import.meta.env.VITE_ACCESS_TOKEN ?? ''

// Reusable logging helper used across the app.
export const log = async (stack, level, packageName, message) => {
  const normalizedStack = String(stack).toLowerCase()
  const normalizedLevel = String(level).toLowerCase()
  const normalizedPackage = String(packageName).toLowerCase()
  const normalizedMessage = String(message)

  if (!ALLOWED_STACKS.includes(normalizedStack) || !ALLOWED_LEVELS.includes(normalizedLevel)) {
    console.warn('[Logger] Invalid stack or level provided')
    return
  }

  console.log(`[${normalizedStack}] ${normalizedLevel} ${normalizedPackage}: ${normalizedMessage}`)

  const token = getAccessToken()

  if (!token) {
    return
  }

  try {
    await fetch(LOG_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        stack: normalizedStack,
        level: normalizedLevel,
        package: normalizedPackage,
        message: normalizedMessage,
      }),
    })
  } catch (error) {
    console.warn('[Logger] Failed to send log entry:', error.message)
  }
}

export const logApiStarted = (endpoint) => {
  void log('frontend', 'info', 'api', `API request started: ${endpoint}`)
}

export const logApiSuccess = (endpoint, detail = '') => {
  const message = detail
    ? `API request success: ${endpoint} (${detail})`
    : `API request success: ${endpoint}`

  void log('frontend', 'info', 'api', message)
}

export const logApiFailure = (endpoint, detail = '') => {
  const message = detail
    ? `API request failure: ${endpoint} (${detail})`
    : `API request failure: ${endpoint}`

  void log('frontend', 'error', 'api', message)
}
