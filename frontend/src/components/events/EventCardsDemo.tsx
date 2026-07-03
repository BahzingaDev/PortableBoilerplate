import { EventCard, EventCardGrid } from './EventCard';

const events = [
  {
    id: 'design-meetup',
    title: 'Design systems meetup',
    startDate: '2026-08-14T18:30:00+01:00',
    endDate: '2026-08-14T21:00:00+01:00',
    location: 'London Design Museum',
    organizer: 'Portable Community',
    summary: 'An evening of practical talks about scalable component systems.',
    image: '/gallery/aurora.svg',
    category: 'Community',
    price: 'Free',
    status: 'upcoming' as const,
    href: '#design-meetup',
  },
  {
    id: 'workshop',
    title: 'Accessible React workshop',
    startDate: '2026-08-20T10:00:00+01:00',
    endDate: '2026-08-20T16:00:00+01:00',
    location: 'Online',
    summary: 'Build keyboard-friendly React interfaces through guided exercises.',
    image: '/gallery/coast.svg',
    category: 'Workshop',
    price: '£45',
    status: 'online' as const,
    href: '#workshop',
  },
  {
    id: 'conference',
    title: 'Frontend architecture conference',
    startDate: '2026-09-05T09:00:00+01:00',
    location: 'Manchester Central',
    summary: 'A full day exploring maintainable frontend platforms and tooling.',
    image: '/gallery/sunset.svg',
    category: 'Conference',
    price: 'Sold out',
    status: 'sold-out' as const,
    href: '#conference',
  },
];

export function EventCardsDemo() {
  return (
    <section className="component-demo" aria-labelledby="event-cards-demo-title">
      <h2 id="event-cards-demo-title">Event listing cards</h2>
      <EventCardGrid>
        {events.map((event, index) => (
          <EventCard
            key={event.id}
            event={event}
            featured={index === 0}
            actions={<a className="button button-call-to-action-outline button-small" href={event.href}>View event</a>}
          />
        ))}
      </EventCardGrid>
    </section>
  );
}
