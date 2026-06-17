import { useEffect, useState } from 'react'
import NotificationCard from '../components/NotificationCard'
import { fetchNotifications } from '../services/api'

const PRIORITY_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
}

const STORAGE_KEY = 'campus-notification-read-ids'
const FETCH_LIMIT = 50
const TOP_NOTIFICATION_COUNT = 10

// Convert API timestamps to a readable string for the cards.
const formatTimestamp = (value) => {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Unknown time'
  }

  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

// Keep read state after refresh using localStorage.
const loadReadIds = () => {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY)
    const parsedValue = storedValue ? JSON.parse(storedValue) : []

    return Array.isArray(parsedValue) ? parsedValue : []
  } catch {
    return []
  }
}

const saveReadIds = (readIds) => {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(readIds))
}

// Normalize the API response so the rest of the UI uses one shape.
const normalizeNotification = (notification, index) => {
  const id = String(
    notification.ID ?? notification.id ?? notification._id ?? `notification-${index}`,
  )
  const type = notification.Type ?? notification.type ?? 'Update'
  const timestamp = notification.Timestamp ?? notification.timestamp ?? ''

  return {
    id,
    type,
    message: notification.Message ?? notification.message ?? 'Untitled notification',
    timestamp,
    timeLabel: formatTimestamp(timestamp),
    priority: PRIORITY_WEIGHT[type] ?? 0,
  }
}

// Priority first, then newest item first.
const sortNotifications = (items) => {
  return [...items].sort((left, right) => {
    if (right.priority !== left.priority) {
      return right.priority - left.priority
    }

    return new Date(right.timestamp).getTime() - new Date(left.timestamp).getTime()
  })
}

function PriorityInbox() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('All')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(FETCH_LIMIT)
  const [readIds, setReadIds] = useState(() => loadReadIds())

  useEffect(() => {
    saveReadIds(readIds)
  }, [readIds])

  useEffect(() => {
    let active = true

    const loadNotifications = async () => {
      setLoading(true)
      setError('')

      try {
        const items = await fetchNotifications({
          page,
          limit,
          notificationType: filter,
        })

        if (!active) {
          return
        }

        const normalizedItems = sortNotifications(items.map(normalizeNotification))
        setNotifications(normalizedItems)
      } catch (fetchError) {
        if (!active) {
          return
        }

        const message = fetchError instanceof Error ? fetchError.message : 'Failed to load notifications'
        setError(message)
        setNotifications([])
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadNotifications()

    return () => {
      active = false
    }
  }, [page, limit, filter])

  const visibleNotifications = notifications.slice(0, TOP_NOTIFICATION_COUNT)
  const hasMore = notifications.length === limit

  const handleFilterChange = (event) => {
    setFilter(event.target.value)
    setPage(1)
  }

  const handleLimitChange = (event) => {
    setLimit(Number(event.target.value))
    setPage(1)
  }

  const handleToggleRead = (id) => {
    setReadIds((currentIds) => {
      const exists = currentIds.includes(id)

      if (exists) {
        return currentIds.filter((itemId) => itemId !== id)
      }

      return [...currentIds, id]
    })
  }

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Campus Notification Service</p>
        <h1>Priority Inbox</h1>
        <p className="intro">
          Notifications are sorted by type weight first, then by newest timestamp.
          Read and unread state is saved in your browser.
        </p>
      </section>

      <section className="panel panel--controls">
        <div className="controls">
          <label className="control">
            <span>Filter</span>
            <select value={filter} onChange={handleFilterChange}>
              <option value="All">All</option>
              <option value="Placement">Placement</option>
              <option value="Result">Result</option>
              <option value="Event">Event</option>
            </select>
          </label>

          <label className="control">
            <span>Limit</span>
            <select value={limit} onChange={handleLimitChange}>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </label>

          <div className="page-info">
            <span>Page</span>
            <strong>{page}</strong>
          </div>
        </div>

        <div className="pagination">
          <button type="button" onClick={() => setPage((currentPage) => Math.max(1, currentPage - 1))} disabled={page === 1}>
            Previous
          </button>
          <button type="button" onClick={() => setPage((currentPage) => currentPage + 1)} disabled={!hasMore}>
            Next
          </button>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>Top 10 notifications</h2>
          <span className={`status ${loading ? 'status--loading' : error ? 'status--error' : 'status--ready'}`}>
            {loading ? 'Loading' : error ? 'Error' : 'Ready'}
          </span>
        </div>

        {error ? <p className="notice notice--error">{error}</p> : null}

        {!loading && visibleNotifications.length === 0 ? (
          <p className="notice">No notifications available.</p>
        ) : null}

        <div className="notification-grid">
          {visibleNotifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              isRead={readIds.includes(notification.id)}
              onToggleRead={handleToggleRead}
            />
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>Current page</h2>
          <span className="muted-text">
            {notifications.length} item{notifications.length === 1 ? '' : 's'} on this page
          </span>
        </div>

        <div className="notification-grid notification-grid--compact">
          {notifications.map((notification) => (
            <NotificationCard
              key={`${notification.id}-page`}
              notification={notification}
              isRead={readIds.includes(notification.id)}
              onToggleRead={handleToggleRead}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export default PriorityInbox
