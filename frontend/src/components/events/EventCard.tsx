import type { ReactNode } from 'react';

export interface EventCardData {
  id: string;
  title: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  location?: string;
  image?: string;
  category?: string;
  price?: string;
  status?: 'upcoming' | 'online' | 'sold-out' | 'cancelled';
  href?: string;
  organizer?: string;
}

interface EventCardProps {
  event: EventCardData;
  actions?: ReactNode;
  featured?: boolean;
  locale?: string;
}

export function EventCard({
  event,
  actions,
  featured = false,
  locale = 'en-GB',
}: EventCardProps) {
  const start = new Date(event.startDate);
  const end = event.endDate ? new Date(event.endDate) : null;
  const month = new Intl.DateTimeFormat(locale, { month: 'short' }).format(start);
  const day = new Intl.DateTimeFormat(locale, { day: '2-digit' }).format(start);
  const dateLabel = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(start);
  const timeLabel = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(start);
  const endTime = end ? new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(end) : null;

  return (
    <article className={`event-card ${featured ? 'event-card-featured' : ''} event-${event.status ?? 'upcoming'}`}>
      {event.image && (
        <div className="event-card-media">
          <img src={event.image} alt="" loading="lazy" />
          {event.category && <span className="event-category">{event.category}</span>}
        </div>
      )}
      <div className="event-card-main">
        <time className="event-date-block" dateTime={event.startDate} aria-label={`${dateLabel}, ${timeLabel}`}>
          <span>{month}</span><strong>{day}</strong>
        </time>
        <div className="event-card-content">
          <div className="event-card-heading">
            {event.status && event.status !== 'upcoming' && (
              <span className={`event-status event-status-${event.status}`}>{event.status.replace('-', ' ')}</span>
            )}
            <h3>{event.href ? <a href={event.href}>{event.title}</a> : event.title}</h3>
          </div>
          <div className="event-card-meta">
            <span><strong>When:</strong> {timeLabel}{endTime ? `–${endTime}` : ''}</span>
            {event.location && <span><strong>Where:</strong> {event.location}</span>}
            {event.organizer && <span><strong>By:</strong> {event.organizer}</span>}
          </div>
          {event.summary && <p>{event.summary}</p>}
          <footer className="event-card-footer">
            {event.price && <strong className="event-price">{event.price}</strong>}
            {actions && <div className="event-card-actions">{actions}</div>}
          </footer>
        </div>
      </div>
    </article>
  );
}

export function EventCardGrid({ children }: { children: ReactNode }) {
  return <div className="event-card-grid">{children}</div>;
}
