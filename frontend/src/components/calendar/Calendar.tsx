import { useMemo, useState } from 'react';

export type CalendarView = 'month' | 'week' | 'day';

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  colour?: string;
}

interface CalendarProps {
  events: readonly CalendarEvent[];
  view: CalendarView;
  onViewChange: (view: CalendarView) => void;
  onCreateEvent?: (event: Omit<CalendarEvent, 'id'>) => void;
}

const dayMs = 86_400_000;
const pad = (value: number) => String(value).padStart(2, '0');
const dateKey = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const addDays = (date: Date, count: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + count);

function startOfWeek(date: Date) {
  const result = startOfDay(date);
  const offset = (result.getDay() + 6) % 7;
  return addDays(result, -offset);
}

function eventsForDate(events: readonly CalendarEvent[], date: Date) {
  const key = dateKey(date);
  return events.filter((event) => event.start.slice(0, 10) === key);
}

export function Calendar({ events, view, onViewChange, onCreateEvent }: CalendarProps) {
  const [cursor, setCursor] = useState(() => startOfDay(new Date()));
  const [creating, setCreating] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDate, setDraftDate] = useState(() => dateKey(new Date()));
  const [draftTime, setDraftTime] = useState('09:00');

  const visibleDays = useMemo(() => {
    if (view === 'day') return [cursor];
    if (view === 'week') {
      const first = startOfWeek(cursor);
      return Array.from({ length: 7 }, (_, index) => addDays(first, index));
    }
    const first = startOfWeek(new Date(cursor.getFullYear(), cursor.getMonth(), 1));
    return Array.from({ length: 42 }, (_, index) => addDays(first, index));
  }, [cursor, view]);

  const heading = view === 'month'
    ? cursor.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
    : view === 'week'
      ? `${visibleDays[0].toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} – ${visibleDays[visibleDays.length - 1]?.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}`
      : cursor.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  function move(direction: number) {
    if (view === 'month') setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + direction, 1));
    else setCursor(addDays(cursor, direction * (view === 'week' ? 7 : 1)));
  }

  return (
    <div className={`calendar calendar-${view}`}>
      <div className="calendar-toolbar">
        <div className="calendar-navigation">
          <button type="button" aria-label="Previous period" onClick={() => move(-1)}>‹</button>
          <button type="button" onClick={() => setCursor(startOfDay(new Date()))}>Today</button>
          <button type="button" aria-label="Next period" onClick={() => move(1)}>›</button>
        </div>
        <h3 aria-live="polite">{heading}</h3>
        <div className="calendar-actions">
          <div className="calendar-view-switcher" aria-label="Calendar view">
            {(['month', 'week', 'day'] as const).map((option) => (
              <button key={option} type="button" className={view === option ? 'is-active' : ''} aria-pressed={view === option} onClick={() => onViewChange(option)}>{option}</button>
            ))}
          </div>
          {onCreateEvent && <button className="button button-call-to-action button-small" type="button" onClick={() => setCreating((value) => !value)}>New event</button>}
        </div>
      </div>

      {creating && (
        <form className="calendar-create" onSubmit={(event) => {
          event.preventDefault();
          if (!draftTitle.trim()) return;
          onCreateEvent?.({ title: draftTitle.trim(), start: `${draftDate}T${draftTime}:00` });
          setDraftTitle('');
          setCreating(false);
        }}>
          <label>Event name<input value={draftTitle} onChange={(event) => setDraftTitle(event.target.value)} required autoFocus /></label>
          <label>Date<input type="date" value={draftDate} onChange={(event) => setDraftDate(event.target.value)} required /></label>
          <label>Time<input type="time" value={draftTime} onChange={(event) => setDraftTime(event.target.value)} required /></label>
          <button className="button button-call-to-action button-small" type="submit">Create</button>
        </form>
      )}

      {view === 'month' ? (
        <div className="calendar-month-grid">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <strong className="calendar-weekday" key={day}>{day}</strong>)}
          {visibleDays.map((date) => {
            const dayEvents = eventsForDate(events, date);
            const isToday = dateKey(date) === dateKey(new Date());
            return (
              <div className={`calendar-day ${date.getMonth() !== cursor.getMonth() ? 'is-outside' : ''} ${isToday ? 'is-today' : ''}`} key={date.toISOString()}>
                <button type="button" className="calendar-date" aria-label={`Open ${date.toDateString()}`} onClick={() => { setCursor(date); onViewChange('day'); }}>{date.getDate()}</button>
                <div className="calendar-day-events">{dayEvents.slice(0, 3).map((event) => <EventPill event={event} key={event.id} />)}{dayEvents.length > 3 && <small>+{dayEvents.length - 3} more</small>}</div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className={`calendar-agenda calendar-agenda-${view}`}>
          {visibleDays.map((date) => (
            <section className="calendar-agenda-column" key={date.toISOString()}>
              <header><span>{date.toLocaleDateString(undefined, { weekday: 'short' })}</span><strong>{date.getDate()}</strong></header>
              <div className="calendar-agenda-events">
                {eventsForDate(events, date).length ? eventsForDate(events, date).map((event) => <EventPill event={event} detailed key={event.id} />) : <span className="calendar-empty-day">No events</span>}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function EventPill({ event, detailed = false }: { event: CalendarEvent; detailed?: boolean }) {
  const start = new Date(event.start);
  return (
    <button className="calendar-event" type="button" style={{ '--event-colour': event.colour ?? 'var(--colour-primary)' } as React.CSSProperties} title={event.title}>
      <span>{start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      <strong>{event.title}</strong>
      {detailed && event.end && <small>until {new Date(event.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small>}
    </button>
  );
}
