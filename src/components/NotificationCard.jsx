import { log } from '../utils/logger'

function NotificationCard({ notification, isRead, onToggleRead }) {
  const handleToggleRead = () => {
    log('frontend', 'info', 'component', `Toggled read state for ${notification.id}`)
    onToggleRead(notification.id)
  }

  return (
    <article className={`notification-card ${isRead ? 'notification-card--read' : 'notification-card--unread'}`}>
      <div className="notification-card__header">
        <span className={`notification-chip notification-chip--${notification.type.toLowerCase()}`}>
          {notification.type}
        </span>
        <span className="notification-card__time">{notification.timeLabel}</span>
      </div>

      <p className="notification-card__message">{notification.message}</p>

      <div className="notification-card__footer">
        <span className={`read-badge ${isRead ? 'read-badge--read' : 'read-badge--unread'}`}>
          {isRead ? 'Read' : 'Unread'}
        </span>

        <button type="button" className="notification-card__button" onClick={handleToggleRead}>
          {isRead ? 'Mark unread' : 'Mark read'}
        </button>
      </div>
    </article>
  )
}

export default NotificationCard
