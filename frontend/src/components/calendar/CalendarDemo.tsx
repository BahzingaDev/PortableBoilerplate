import { useState } from 'react';
import { Calendar } from './Calendar';
import type { CalendarEvent, CalendarView } from './Calendar';

const today = new Date();
const key = (offset: number) => {
  const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

export function CalendarDemo() {
  const [view, setView] = useState<CalendarView>('month');
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: 'planning', title: 'Sprint planning', start: `${key(0)}T09:30:00`, end: `${key(0)}T10:30:00`, colour: '#4e95d9' },
    { id: 'review', title: 'Design review', start: `${key(2)}T14:00:00`, colour: '#8b5cf6' },
    { id: 'launch', title: 'Release 1.5', start: `${key(5)}T11:00:00`, colour: '#22a06b' },
  ]);

  return (
    <section className="component-demo component-demo-wide" aria-labelledby="calendar-demo-title">
      <h2 id="calendar-demo-title">Calendar</h2>
      <p>Month, week, and day views with inline event creation.</p>
      <Calendar events={events} view={view} onViewChange={setView} onCreateEvent={(event) => setEvents((current) => [...current, { ...event, id: `event-${Date.now()}` }])} />
    </section>
  );
}
